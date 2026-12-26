import { X } from 'lucide-react'
import type { Ref } from 'react'

export function HelpDialog({ ref }: { ref: Ref<HTMLDialogElement> }) {
  return (
    <dialog
      ref={ref}
      className="help"
      aria-labelledby="help-title"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <form method="dialog" className="help-content">
        <div className="help-head">
          <h2 id="help-title">Como funciona</h2>
          <button className="icon-button" aria-label="Fechar">
            <X aria-hidden="true" />
          </button>
        </div>
        <dl>
          <dt>Filamento</dt>
          <dd>Preço por kg × peso em gramas ÷ 1000</dd>
          <dt>Impressão (energia)</dt>
          <dd>Tempo de impressão × energia por hora</dd>
          <dt>Mão de obra</dt>
          <dd>Tempo de trabalho × valor da hora</dd>
          <dt>Preço de venda</dt>
          <dd>Soma dos custos, com a embalagem, mais o percentual de ganho</dd>
        </dl>
        <p>Nenhum valor é salvo. Ao recarregar a página, a calculadora volta ao padrão.</p>
      </form>
    </dialog>
  )
}
