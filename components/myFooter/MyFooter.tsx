import styles from './myFooter.module.scss';
import SocialsIcons from 'components/socialsIcons/SocialsIcons';

function MyFooter() {
  return (
    <footer className={styles.myFooter}>
      <SocialsIcons />
      Copyright &#169; Developed by Jeslyn Le&oacute;n 🤍
    </footer>
  )
}

export default MyFooter;