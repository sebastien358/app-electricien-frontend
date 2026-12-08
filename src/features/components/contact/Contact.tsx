'use client';

import { useState, type FormEvent } from 'react';
import styles from './Contact.module.scss';

export default function Contact() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // TODO : envoyer les données (fetch vers ta route API / Symfony)
        setSent(true);
    };

    return (
        <main className={styles['page']}>
            <section className={styles['intro']}>
                <h1 className={styles['intro__title']}>Parlons de votre projet.<br />Réponse sous 24 h.</h1>
                <p className={styles['intro__text']}>Tableau, rénovation, éclairage ou dépannage : décrivez votre besoin et recevez un devis gratuit, par écrit, sans engagement.</p>
            </section>

            <section className={styles['contact']}>
                <div className={styles['contact__grid']}>
                    <div className={styles['form']}>
                        {sent ? (
                            <div className={styles['form__success']}>
                                <span className={styles['form__success-icon']}>
                                  <svg className={styles['icon-check']} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                                </span>
                                <h2 className={styles['form__success-title']}>Merci, votre demande est bien envoyée.</h2>
                                <p className={styles['form__success-text']}>Un électricien certifié vous recontacte sous 24 h.</p>
                                <button className={styles['form__reset']} type="button" onClick={() => setSent(false)}>
                                    Envoyer une autre demande
                                </button>
                            </div>
                        ) : (
                            <form className={styles['form__body']} onSubmit={handleSubmit}>
                                <h2 className={styles['form__title']}>Demander un devis</h2>

                                <div className={styles['form__row']}>
                                    <div className={styles['form__field']}>
                                        <label className={styles['form__label']} htmlFor="name">Nom complet *</label>
                                        <input className={styles['form__input']} id="name" name="name" type="text" placeholder="Jean Dupont" required />
                                    </div>
                                    <div className={styles['form__field']}>
                                        <label className={styles['form__label']} htmlFor="phone">Téléphone</label>
                                        <input className={styles['form__input']} id="phone" name="phone" type="tel" placeholder="06 00 00 00 00" />
                                    </div>
                                </div>

                                <div className={styles['form__row']}>
                                    <div className={styles['form__field']}>
                                        <label className={styles['form__label']} htmlFor="email">E-mail *</label>
                                        <input className={styles['form__input']} id="email" name="email" type="email" placeholder="vous@exemple.fr" required />
                                    </div>
                                    <div className={styles['form__field']}>
                                        <label className={styles['form__label']} htmlFor="service">Type de projet</label>
                                        <select className={styles['form__select']} id="service" name="service" defaultValue="">
                                            <option value="" disabled>Choisir un service</option>
                                            <option value="tableau">Remplacement de tableau</option>
                                            <option value="renovation">Rénovation électrique complète</option>
                                            <option value="eclairage">Éclairage design &amp; installation</option>
                                            <option value="urgence">Dépannage d'urgence</option>
                                            <option value="autre">Autre</option>
                                        </select>
                                    </div>
                                </div>

                                <div className={styles['form__field']}>
                                    <label className={styles['form__label']} htmlFor="message">Votre message *</label>
                                    <textarea className={styles['form__textarea']} id="message" name="message" rows={6} placeholder="Décrivez votre besoin : type de logement, travaux souhaités, délais…" required></textarea>
                                </div>

                                <label className={styles['form__consent']} htmlFor="consent">
                                    <input className={styles['form__check']} id="consent" name="consent" type="checkbox" required />
                                    <span className={styles['form__consent-text']}>J'accepte d'être recontacté au sujet de ma demande.</span>
                                </label>

                                <button className={styles['form__submit']} type="submit">
                                    Envoyer ma demande
                                    <span className={styles['form__submit-icon']}>
                                        <svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg>
                                    </span>
                                </button>
                            </form>
                        )}
                    </div>

                    <aside className={styles['contact__aside']}>
                        <div className={styles['info']}>
                          <span className={styles['info__icon']}>
                            <svg className={styles['info__svg']} viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
                          </span>
                            <div>
                                <h3 className={styles['info__title']}>Téléphone</h3>
                                <a className={styles['info__text']} href="tel:0142114358">01-421-14358</a>
                            </div>
                        </div>
                        <div className={styles['info']}>
                          <span className={styles['info__icon']}>
                            <svg className={styles['info__svg']} viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                          </span>
                            <div>
                                <h3 className={styles['info__title']}>E-mail</h3>
                                <a className={styles['info__text']} href="mailto:contact@fabelec.fr">contact@fabelec.fr</a>
                            </div>
                        </div>
                        <div className={styles['info']}>
                          <span className={styles['info__icon']}>
                            <svg className={styles['info__svg']} viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
                          </span>
                            <div>
                                <h3 className={styles['info__title']}>Zone d'intervention</h3>
                                <p className={styles['info__text']}>Normandie et Île-de-France</p>
                            </div>
                        </div>
                        <div className={styles['info']}>
                          <span className={styles['info__icon']}>
                            <svg className={styles['info__svg']} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                          </span>
                            <div>
                                <h3 className={styles['info__title']}>Horaires</h3>
                                <p className={styles['info__text']}>Lun - Ven : 8h - 18h</p>
                            </div>
                        </div>

                        <div className={styles['urgent']}>
                            <h3 className={styles['urgent__title']}>Urgence électrique ?</h3>
                            <p className={styles['urgent__text']}>Appelez-nous, un électricien intervient 24h/24, 7j/7.</p>
                            <a className={styles['urgent__phone']} href="tel:0780468148">
                                07 80 46 81 48
                                <span className={styles['urgent__phone-icon']}>✆</span>
                            </a>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
}