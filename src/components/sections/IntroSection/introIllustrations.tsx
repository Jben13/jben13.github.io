import { purpleChibi, chibi, jben, cosmicChibi } from '@/assets';
import { Starfield } from '@/components/effects/Starfield';
import styles from './intro.module.css';

export function IntroIllustration() {
  return (
    <div className={styles.illustration}>
      <div aria-hidden="true" className={styles.illustrationGlow}/>
      <Starfield density={45} className="opacity-50"/> 
      <img
        src={cosmicChibi}
        alt="JBen Chibi"
        className={styles.chibi}
        fetchPriority="high"
        loading="eager"
        draggable={false}
      />
      <div aria-hidden="true" className={styles.deskGlow}/>
      <Starfield density={15} className="z-10 opacity-40"/>
    </div>
  );
}