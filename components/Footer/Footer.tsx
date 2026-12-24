import css from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Dima Semenovych</p>
          <p>
            GitHub: <a href="https://github.com/Dima-dev1">Dima-dev1</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
