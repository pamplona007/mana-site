'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useSyncExternalStore, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/Button'
import { ABERTURA_WHATSAPP, WHATSAPP_NUMERO } from '@/data/empresa'
import { BEBIDA_LIVRE } from '@/data/planos'
import { TIPOS_EVENTO, contatoSchema, hojeISO, type ContatoValues } from '@/schemas/contato'
import { montarLinkWhatsapp, montarMensagemContato } from '@/utils/whatsapp'
import styles from './styles.module.scss'

type Envio = { link: string }

/** Assinatura vazia: o `min` da data só existe no navegador, para o HTML estático não guardar a data do build. */
const nadaParaAssinar = () => () => {}

/** Mínimo da Ilha de pizzas, dito ao cliente sem bloquear os outros tipos de evento. */
const DICA_CONVIDADOS = `Para a Ilha de pizzas, o mínimo é de ${BEBIDA_LIVRE.minimoConvidados} convidados.`

/** Liga o controle à dica e ao erro, para leitor de tela anunciar os dois junto com o campo. */
function acessibilidade(id: string, erro: string | undefined, dica: boolean) {
  const descritores = [dica ? `${id}-dica` : '', erro ? `${id}-erro` : ''].filter(Boolean).join(' ')
  return {
    'aria-invalid': erro ? true : undefined,
    'aria-describedby': descritores || undefined,
  }
}

type CampoProps = {
  id: string
  rotulo: string
  erro?: string
  dica?: string
  amplo?: boolean
  children: ReactNode
}

function Campo({ id, rotulo, erro, dica, amplo = false, children }: CampoProps) {
  return (
    <div className={amplo ? `${styles.campo} ${styles.campoAmplo}` : styles.campo}>
      <label htmlFor={id} className={styles.rotulo}>
        {rotulo}
      </label>
      {children}
      {dica && (
        <p id={`${id}-dica`} className={styles.dica}>
          {dica}
        </p>
      )}
      {erro && (
        <p id={`${id}-erro`} className={styles.erro}>
          {erro}
        </p>
      )}
    </div>
  )
}

/**
 * Monta a mensagem do WhatsApp com os dados do evento. Nada é enviado a servidor:
 * a validação roda no navegador e o `wa.me` abre com o texto pronto.
 */
export function FormularioContato() {
  const [envio, setEnvio] = useState<Envio | null>(null)
  const minimo = useSyncExternalStore(nadaParaAssinar, hojeISO, () => undefined)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContatoValues>({
    resolver: zodResolver(contatoSchema),
    mode: 'onTouched',
    defaultValues: { nome: '', data: '', convidados: '', bairroCidade: '', observacoes: '' },
  })

  function aoEnviar(dados: ContatoValues) {
    const link = montarLinkWhatsapp(WHATSAPP_NUMERO, montarMensagemContato(dados, ABERTURA_WHATSAPP))
    window.open(link, '_blank', 'noopener,noreferrer')
    setEnvio({ link })
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(aoEnviar)}
      onChange={() => setEnvio(null)}
      noValidate
      aria-label="Montar mensagem para o WhatsApp"
    >
      <p className={styles.aviso}>
        Você vai confirmar e enviar pelo WhatsApp. Nenhum dado é enviado para o site.
      </p>

      <div className={styles.grade}>
        <Campo id="contato-nome" rotulo="Nome" erro={errors.nome?.message}>
          <input
            id="contato-nome"
            type="text"
            autoComplete="name"
            className={styles.controle}
            {...acessibilidade('contato-nome', errors.nome?.message, false)}
            {...register('nome')}
          />
        </Campo>

        <Campo id="contato-tipo" rotulo="Tipo de evento" erro={errors.tipoEvento?.message}>
          <select
            id="contato-tipo"
            className={styles.controle}
            {...acessibilidade('contato-tipo', errors.tipoEvento?.message, false)}
            {...register('tipoEvento')}
          >
            <option value="">Escolha uma opção</option>
            {TIPOS_EVENTO.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo}
              </option>
            ))}
          </select>
        </Campo>

        <Campo id="contato-data" rotulo="Data do evento" erro={errors.data?.message}>
          <input
            id="contato-data"
            type="date"
            min={minimo}
            className={styles.controle}
            {...acessibilidade('contato-data', errors.data?.message, false)}
            {...register('data')}
          />
        </Campo>

        <Campo
          id="contato-convidados"
          rotulo="Número de convidados"
          erro={errors.convidados?.message}
          dica={DICA_CONVIDADOS}
        >
          <input
            id="contato-convidados"
            type="text"
            inputMode="numeric"
            className={styles.controle}
            {...acessibilidade('contato-convidados', errors.convidados?.message, true)}
            {...register('convidados')}
          />
        </Campo>

        <Campo
          id="contato-bairro"
          rotulo="Bairro ou cidade"
          erro={errors.bairroCidade?.message}
          amplo
        >
          <input
            id="contato-bairro"
            type="text"
            autoComplete="address-level2"
            className={styles.controle}
            {...acessibilidade('contato-bairro', errors.bairroCidade?.message, false)}
            {...register('bairroCidade')}
          />
        </Campo>

        <Campo
          id="contato-observacoes"
          rotulo="Observações (opcional)"
          erro={errors.observacoes?.message}
          amplo
        >
          <textarea
            id="contato-observacoes"
            rows={4}
            className={`${styles.controle} ${styles.area}`}
            {...acessibilidade('contato-observacoes', errors.observacoes?.message, false)}
            {...register('observacoes')}
          />
        </Campo>
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth>
        Confirmar e abrir no WhatsApp
      </Button>

      {/* A região fica montada desde o início: leitores de tela só anunciam o que muda dentro dela. */}
      <div role="status" className={styles.status}>
        {envio && (
          <div className={styles.envio}>
            <p className={styles.envioTexto}>
              Mensagem pronta. Se o WhatsApp não abriu em outra aba, use o link abaixo.
            </p>
            <Button href={envio.link} variant="secondary" size="md">
              Abrir o WhatsApp de novo
            </Button>
          </div>
        )}
      </div>
    </form>
  )
}
