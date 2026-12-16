"use client"

import styles from './Services.module.scss';

import { useAnimationService } from "@/shared/animations/useAnimationService";
import tableau from '@/assets/images/tableau-service.jpg'
import RenovElec from '@/assets/images/renov-elec-service.jpg'
import Eclairage from '@/assets/images/eclairage-service.jpg'
import Depanage from '@/assets/images/depanage-service.jpg'
import Image from "next/image";
import Link from 'next/link';

const services = [
    {
        id: 'panel',
        img: tableau,
        title: 'Remplacement de tableau',
        text: 'Remplacez un vieux tableau à fusibles ou sous-dimensionné par un tableau adapté aux charges modernes.',
        points: ['Tableau neuf aux normes en vigueur', 'Chaque circuit étiqueté', 'Essais et contrôle avant remise', 'Devis écrit avant les travaux'],
    },
    {
        id: 'renovation',
        img: RenovElec,
        title: 'Rénovation électrique complète',
        text: 'Rénovation complète ou partielle pour les maisons anciennes encore en câblage ancien ou en aluminium.',
        points: ['Diagnostic de l’installation existante', 'Câblage et prises mis à neuf', 'Travaux propres, par pièce', 'Planning respecté'],
    },
    {
        id: 'lighting',
        img: Eclairage,
        title: 'Éclairage design & installation',
        text: 'Spots encastrés, circuits avec variateur et éclairage extérieur, câblés et finis proprement.',
        points: ['Spots encastrés et variateurs', 'Éclairage extérieur et terrasse', 'Conseils d’implantation', 'Finitions soignées'],
    },
    {
        id: 'emergency',
        img: Depanage,
        title: 'Dépannage d’urgence',
        text: 'Disjoncteur qui saute, panne de courant, odeur de brûlé : un électricien certifié intervient rapidement.',
        points: ['Disponible 24h/24, 7j/7', 'Mise en sécurité immédiate', 'Diagnostic de la panne', 'Réparation durable'],
    },
];

const steps = [
    { title: 'Premier contact', text: 'Vous décrivez votre besoin, nous vous répondons sous 24 h.' },
    { title: 'Visite et devis', text: 'Visite sur place puis devis écrit et détaillé, au prix ferme.' },
    { title: 'Travaux', text: 'Intervention propre par un électricien certifié, dans les délais.' },
    { title: 'Contrôle', text: 'Essais, circuits étiquetés et explications avant de partir.' },
];

const faq = [
    { q: 'Le devis est-il gratuit ?', a: 'Oui. Le devis est gratuit et remis par écrit avant tout travail, sans engagement.' },
    { q: 'Quels sont vos délais d’intervention ?', a: 'Nous répondons sous 24 h. Pour un dépannage d’urgence, nous intervenons au plus vite, 24h/24 et 7j/7.' },
    { q: 'Quelle est votre zone d’intervention ?', a: 'Nous intervenons en Normandie et en Île-de-France.' },
    { q: 'Travaillez-vous pour les professionnels ?', a: 'Oui, nous intervenons pour les particuliers comme pour les commerces et les locaux professionnels.' },
];

export default function Services() {

    {/* Animation GSAP */}

    const { pageRef, imgRefs, urgentRef, processTitle } = useAnimationService()

    return (
        <div className={styles['page']} ref={pageRef}>
            <section className={styles['intro']}>
                <h1 className={styles['intro__title']}>Nos services.</h1>
                <p className={styles['intro__text']}>Du tableau électrique au dépannage d’urgence, chaque chantier est réalisé par un électricien certifié, avec un devis écrit et un prix honnête.</p>
            </section>

            <section className={styles['services']} id="services">
                {services.map((s, i) => (
                    <article
                        key={s.id}
                        className={i % 2 ? `${styles['services__item']} ${styles['services__item--reverse']}` : styles['services__item']}
                    >
                        <div className={`${styles['services__image']} ${styles[`services__image--${s.id}`]}`} ref={(el) => { imgRefs.current[i] = el;} }>
                            <Image src={s.img ?? ""} alt={'Image tableau éléctrique'} height={700} width={485} />
                        </div>
                        <div className={styles['services__content']}>
                            <span className={styles['services__number']}>{String(i + 1).padStart(2, '0')}</span>
                            <h2 className={styles['services__title']}>{s.title}</h2>
                            <p className={styles['services__text']}>{s.text}</p>
                            <ul className={styles['services__points']}>
                                {s.points.map((p) => (
                                    <li key={p} className={styles['services__point']}>{p}</li>
                                ))}
                            </ul>
                            <Link className={styles['services__btn']} href="/contact">
                                Demander un devis
                                <span className={styles['services__btn-icon']}>
                                    <svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg>
                                </span>
                            </Link>
                        </div>
                    </article>
                ))}
            </section>

            <section className={styles['process']}>
                <h2 className={styles['title']} ref={processTitle}>Comment ça se passe.</h2>
                <div className={styles['process__list']}>
                    {steps.map((s, i) => (
                        <div key={s.title} className={styles['process__step']}>
                            <span className={styles['process__number']}>{i + 1}</span>
                            <h3 className={styles['process__title']}>{s.title}</h3>
                            <p className={styles['process__text']}>{s.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles['urgent']} ref={urgentRef}>
                <div className={styles['urgent__box']}>
                    <div className={styles['urgent__content']}>
                        <h2 className={styles['urgent__title']}>Urgence électrique ?</h2>
                        <p className={styles['urgent__text']}>Un électricien certifié intervient 24h/24, 7j/7.</p>
                    </div>
                    <a className={styles['urgent__phone']} href="tel:0780468148">
                        07 80 46 81 48
                        <span className={styles['urgent__phone-icon']}>✆</span>
                    </a>
                </div>
            </section>

            <section className={styles['faq']}>
                <h2 className={styles['title']}>Questions fréquentes.</h2>
                <div className={styles['faq__list']}>
                    {faq.map((f) => (
                        <details key={f.q} className={styles['faq__item']}>
                            <summary className={styles['faq__question']}>{f.q}</summary>
                            <p className={styles['faq__answer']}>{f.a}</p>
                        </details>
                    ))}
                </div>
            </section>
        </div>
    );
}