import s from './Contact.module.css'
import { Menu } from './components/menu'

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <>
      <Menu />
      <main className={s.wrapContact}>
        <section className={s.loginCard}>
          <h1>contato</h1>
          <form className={s.loginForm} onSubmit={handleSubmit}>
            <label htmlFor="name">Nome</label>
            <input id="name" type="text" placeholder="Digite seu nome" />

            <label htmlFor="email">E-mail</label>
            <input id="email" type="email" placeholder="Digite seu e-mail" />

            <label htmlFor="password">Senha</label>
            <input id="password" type="password" placeholder="Digite sua senha" />

            <button type="submit">Entrar</button>
              <a href="https://wa.me" target="_blank">Conversar no WhatsApp</a>


          </form>
        </section>
      </main>
    </>
  )
}

export default Contact
