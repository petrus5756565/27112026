import s from './Produtos.module.css'
import { Menu } from '../../components/menu'

const produtos = [
  { nome: 'Produto 1', descricao: 'Descrição do produto 1' },
  { nome: 'Produto 2', descricao: 'Descrição do produto 2' },
  { nome: 'Produto 3', descricao: 'Descrição do produto 3' },
]

function Produtos() {
  return (
    <>
      <Menu />
      <main className={s.wrapProdutos}>
        <h1>Produtos</h1>
        <section className={s.grid}>
          {produtos.map((produto) => (
            <article className={s.card} key={produto.nome}>
              <div className={s.image}>Produto</div>
              <h2>{produto.nome}</h2>
              <p>{produto.descricao}</p>
            </article>
          ))}
        </section>
      </main>
    </>
  )
}

export default Produtos
