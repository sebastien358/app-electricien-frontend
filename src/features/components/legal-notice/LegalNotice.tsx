import Link from 'next/link';
import styles from './LegalNotice.module.scss';

const SECTIONS = [
    { id: 'editeur', label: 'Éditeur' },
    { id: 'hebergeur', label: 'Hébergeur' },
    { id: 'propriete', label: 'Propriété intellectuelle' },
    { id: 'donnees', label: 'Données personnelles' },
    { id: 'cookies', label: 'Cookies' },
    { id: 'responsabilite', label: 'Responsabilité' },
];

export default function LegalNotice() {
    return (
        <main className={styles['mentions']}>
            <header className={styles['mentions__hero']}>
                <h1 className={styles['mentions__title']}>Mentions légales</h1>
                <p className={styles['mentions__intro']}>
                    Site de démonstration réalisé par <span className={styles['mentions__placeholder']}>Sébastien Petit</span>.
                    Les informations, avis et chiffres présentés sont fictifs.
                </p>
            </header>

            <div className={styles['mentions__layout']}>
                <nav className={styles['mentions__nav']} aria-label="Sommaire">
                    {SECTIONS.map((s) => (
                        <a key={s.id} href={`#${s.id}`} className={styles['mentions__nav-link']}>
                            {s.label}
                        </a>
                    ))}
                </nav>

                <div className={styles['mentions__content']}>
                    <section id="editeur" className={styles['mentions__section']}>
                        <h2 className={styles['mentions__heading']}>Éditeur du site</h2>
                        <ul className={styles['mentions__label']}>
                            <li className={styles['mentions__label-row']}>
                                <span className={styles['mentions__label-key']}>Raison sociale</span>
                                <span className={styles['mentions__label-value']}>Entrepreneur individuel</span>
                            </li>
                            <li className={styles['mentions__label-row']}>
                                <span className={styles['mentions__label-key']}>Adresse</span>
                                <span className={styles['mentions__label-value']}>
                                    <span className={styles['mentions__placeholder']}>Bois-Anzeray</span>
                                </span>
                            </li>
                            <li className={styles['mentions__label-row']}>
                                <span className={styles['mentions__label-key']}>SIRET</span>
                                <span className={styles['mentions__label-value']}>
                                  <span className={styles['mentions__placeholder']}>[n° SIRET]</span>
                                </span>
                            </li>
                            <li className={styles['mentions__label-row']}>
                                <span className={styles['mentions__label-key']}>Téléphone</span>
                                <span className={styles['mentions__label-value']}>07 80 46 81 48</span>
                            </li>
                            <li className={styles['mentions__label-row']}>
                                <span className={styles['mentions__label-key']}>E-mail</span>
                                <span className={styles['mentions__label-value']}>
                                  <span className={styles['mentions__placeholder']}>sebastienpetit27330@gmail.com</span>
                                </span>
                            </li>
                            <li className={styles['mentions__label-row']}>
                                <span className={styles['mentions__label-key']}>Directeur de publication</span>
                                <span className={styles['mentions__label-value']}>
                                  <span className={styles['mentions__placeholder']}>Sébastien Petit</span>
                                </span>
                            </li>
                        </ul>
                    </section>

                    <section id="hebergeur" className={`${styles['mentions__section']} ${styles['heading']}`}>
                        <h2 className={styles['mentions__heading']}>Hébergeur</h2>
                        <p className={styles['mentions__text']}>
                            Le site est hébergé par o2switch SAS, 222-224 Boulevard Gustave Flaubert, 63000 Clermont-Ferrand,
                            téléphone : <span className={styles['mentions__placeholder']}>04 44 44 60 40.</span>.
                        </p>
                    </section>

                    <section id="propriete" className={styles['mentions__section']}>
                        <h2 className={styles['mentions__heading']}>Propriété intellectuelle</h2>
                        <p className={styles['mentions__text']}>
                            Les textes, images, logos et éléments graphiques du site appartiennent à FabElec, sauf mention contraire.
                            Toute reproduction sans autorisation écrite est interdite.
                        </p>
                    </section>

                    <section id="donnees" className={styles['mentions__section']}>
                        <h2 className={styles['mentions__heading']}>Données personnelles</h2>
                        <p className={styles['mentions__text']}>
                            Les informations transmises via le formulaire de devis servent uniquement à répondre à votre demande.
                            Elles ne sont ni vendues ni cédées.
                        </p>
                        <p className={styles['mentions__text']}>
                            Vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à
                            l’adresse e-mail ci-dessus. En cas de désaccord, vous pouvez saisir la{' '}
                            <a className={styles['mentions__link']} href="https://www.cnil.fr" target="_blank" rel="noreferrer">
                                CNIL
                            </a>
                            .
                        </p>
                    </section>

                    <section id="cookies" className={styles['mentions__section']}>
                        <h2 className={styles['mentions__heading']}>Cookies</h2>
                        <p className={styles['mentions__text']}>
                            Le site n’utilise que les cookies nécessaires à son fonctionnement.
                        </p>
                    </section>

                    <section id="responsabilite" className={styles['mentions__section']}>
                        <h2 className={styles['mentions__heading']}>Responsabilité</h2>
                        <p className={styles['mentions__text']}>
                            FabElec s’efforce de fournir des informations exactes, mais ne peut garantir l’absence d’erreur.
                            Les liens vers d’autres sites n’engagent pas sa responsabilité.
                        </p>
                    </section>

                    <aside className={styles['mentions__cta']}>
                        <p className={styles['mentions__cta-text']}>Un chantier qui a besoin d’un électricien certifié ?</p>
                        <Link href="/contact" className={styles['mentions__cta-button']}>
                            Demander un devis
                        </Link>
                    </aside>
                </div>
            </div>
        </main>
    );
}