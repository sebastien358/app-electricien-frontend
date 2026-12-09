"use client"

import styles from "./page.module.scss";

import TestimonialModal from "@/components/modal-testimonials/TestimonialModal";
import ImgHero  from '@/assets/images/img-hero.jpg'
import ImgCablesElec from '@/assets/images/img-cables.webp'
import ImgTableau from '@/assets/images/tableau-elec.jpeg'
import ImgRecharged from '@/assets/images/recharged-car.jpg'
import ImgLightFixture from '@/assets/images/light-fixture.jpg'
import ImgRenovElec from '@/assets/images/renov-elec.jpg'
import ImgFeature from '@/assets/images/img-feature.jpeg'

import {useState} from "react";
import Image from "next/image";
import Link from "next/link";

export default function Page() {

  const [open, setOpen] = useState<boolean>(false)

  function onClose() {
    setOpen(false)
  }

  return (
      <main className={styles['page']}>
        {/* HERO */}
        <section className={styles['hero']}>
          <div className={styles['hero__top']}>
            <h1 className={styles['hero__title']}>Une électricité de confiance.<br />Un pro certifié.</h1>
            <div className={styles['hero__side']}>
              <p className={styles['hero__text']}>
                Services électriques résidentiels et commerciaux - tableau, rénovation et dépannage d'urgence, dans les normes, par un pro certifié.
              </p>
              <Link className={`${styles['btn']} ${styles['btn--yellow']}`} href="/services">Découvrir nos services<span className={styles['btn__icon']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></Link>
            </div>
          </div>
          <div className={styles['hero__image']}>
            <Image
                src={ImgHero}
                alt="Image tableau electricité"
                width={1040}
                height={800}
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
            <div className={styles['hero__badge']}>
              <strong className={styles['hero__badge-title']}>15+ ans</strong>
              <div className={styles['hero__avatars']}>
                <i className={styles['hero__avatar']}></i><i className={styles['hero__avatar']}></i><i className={styles['hero__avatar']}></i><i className={styles['hero__avatar']}></i><i className={styles['hero__avatar']}></i>
              </div>
              <span className={styles['hero__badge-label']}>professionnel certifié</span>
            </div>

            <div className={styles['hero__content']}>
              <h1>Électricien à Bernay.</h1>
              <p className={styles['hero__sub']}>Depuis 2009 • Bernay & alentours</p>
              <Link className={styles['hero__content__btn']} href={"/contact"}> Devis gratuit →</Link>
            </div>

            <div className={styles['hero__tags']}>
              <span className={`${styles['hero__tag']} ${styles['hero__tag--blue']}`}>Travail professionnel</span>
              <span className={`${styles['hero__tag']} ${styles['hero__tag--green']}`}>Travail soigné</span>
              <span className={`${styles['hero__tag']} ${styles['hero__tag--lime']}`}>Dépannage d'urgence le jour même</span>
            </div>
          </div>
        </section>
        {/* ABOUT */}
        <section className={styles['about']}>
          <div className={styles['about__top']}>
            <h2 className={styles['title']}>Des électriciens d'abord.<br />Pas des vendeurs.</h2>
            <p className={styles['about__text']}>FabElec a démarré en 2009 avec un seul camion et une règle simple : expliquer le chantier en langage clair, le chiffrer honnêtement, et laisser le tableau mieux étiqueté que quand on l'a trouvé. Seize ans plus tard, cette règle dirige toujours l'entreprise.</p>
          </div>
          <div className={styles['about__grid']}>
            <div className={`${styles['about__image']} ${styles['about__image--left']}`}>
              <Image src={ImgCablesElec} alt={'Image de câbles électriques'} width={1200} height={800} />
            </div>
            <div className={`${styles['about__stat']} ${styles['about__stat--100']}`}>
              <strong className={styles['about__value']}>100%</strong>
              <span className={styles['about__label']}>Un pro certifié sur chaque chantier</span>
            </div>
            <div className={`${styles['about__stat']} ${styles['about__stat--rating']}`}>
              <strong className={styles['about__value']}>4.9/5</strong>
              <span className={styles['about__label']}>Note moyenne des avis</span>
            </div>
            <div className={`${styles['about__image']} ${styles['about__image--right']}`}>
              <Image src={ImgTableau} alt={'Tableau électrique nouvelle norme'} width={1200} height={800} />
            </div>
          </div>
        </section>
        {/* SERVICES */}
        <section className={styles['services']}>
          <div className={styles['section-head']}>
            <h2 className={styles['title']}>Solutions électriques<br />complètes</h2>
            <Link className={`${styles['btn']} ${styles['btn--yellow']} ${styles['btn--sm']}`} href="/services">Voir nos services<span className={styles['btn__icon']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></Link>
          </div>
          <div className={styles['services__list']}>
            <article className={`${styles['services__card']} ${styles['services__card--panel']}`}>
              <Image src={ImgRecharged} alt={'Borne de recharge pour voiture électrique'} width={1200} height={800} />
              <span className={styles['services__arrow']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
              <div className={styles['services__body']}>
                <h3 className={styles['services__title']}>Installation de borne de recharge</h3>
                <p className={styles['services__text']}>Rechargez votre voiture électrique à la maison, en toute sécurité, avec une borne adaptée à votre installation et à votre véhicule.</p>
              </div>
            </article>
            <article className={`${styles['services__card']} ${styles['services__card--wiring']}`}>
              <Image src={ImgRenovElec} alt={'Rénovation électrique'} width={1200} height={800} />
              <span className={styles['services__arrow']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
              <div className={styles['services__body']}>
                <h3 className={styles['services__title']}>Rénovation électrique complète</h3>
                <p className={styles['services__text']}>Rénovation complète ou partielle pour les maisons anciennes encore en câblage ancien ou en aluminium.</p>
              </div>
            </article>
            <article className={`${styles['services__card']} ${styles['services__card--lighting']}`}>
              <Image src={ImgLightFixture} alt={'Tableau électrique nouvelle norme'} width={1200} height={800} />
              <span className={styles['services__arrow']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
              <div className={styles['services__body']}>
                <h3 className={styles['services__title']}>Éclairage design &amp; installation</h3>
                <p className={styles['services__text']}>Spots encastrés, circuits avec variateur et éclairage extérieur, câblés et finis proprement.</p>
              </div>
            </article>
          </div>
        </section>
        {/* FEATURES */}
        <section className={styles['features']}>
          <div className={styles['features__stage']}>
            <div className={styles['features__head']}>
              <h2 className={styles['title']}>Quatre garanties<br />sans exception.</h2>
              <p className={styles['features__intro']}>Nous ne sommes pas le devis le moins cher que vous aurez - nous sommes celui qui ne vous fera pas rappeler dans six mois.</p>
            </div>
            <div className={styles['features__image']}>
              <Image src={ImgFeature} alt={'Tableau électrique nouvelle norme'} width={1200} height={800} />
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--1']}`}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>La sécurité d'abord</h3><p className={styles['features__text']}>Nous suivons des normes de sécurité strictes pour protéger votre propriété et vos proches.</p></div>
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--2']}`}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>Un pro qualifié</h3><p className={styles['features__text']}>Notre pro certifié apporte expertise et expérience à chaque chantier.</p></div>
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--3']}`}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>Assistance 24h/24, 7j/7</h3><p className={styles['features__text']}>Les urgences électriques peuvent arriver à tout moment. Nous sommes toujours là pour vous aider.</p></div>
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--4']}`}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>Tarifs transparents</h3><p className={styles['features__text']}>Pas de frais cachés. Nous fournissons des devis honnêtes et des tarifs compétitifs.</p></div>
            </div>
          </div>
        </section>
        {/* REVIEWS */}
        <section className={styles['reviews']}>
          <div className={styles['section-head']}>
            <h2 className={styles['title']}>La confiance des propriétaires<br />dans leurs moments les plus difficiles.</h2>
            <div className={styles['reviews__nav']}>
              <button className={styles['reviews__btn']} type="button">&larr;</button>
              <button className={`${styles['reviews__btn']} ${styles['reviews__btn--active']}`} type="button">&rarr;</button>
            </div>
          </div>
          <div className={styles['reviews__list']}>
            <article className={styles['reviews__card']}>
              <span className={styles['reviews__stars']}>★★★★★</span>
              <p className={styles['reviews__text']}>Le tableau disjonctait à 23h et quelqu'un était à notre porte en quarante minutes. Réparé correctement, sans nous vendre quoi que ce soit dont nous n'avions pas besoin.</p>
              <div className={styles['reviews__author']}>
                <i className={styles['reviews__avatar']}></i>
                <div>
                  <strong className={styles['reviews__name']}>R. Leroy</strong>
                  <span className={styles['reviews__role']}>Locataire commercial</span>
                </div>
              </div>
            </article>
            <article className={styles['reviews__card']}>
              <span className={styles['reviews__stars']}>★★★★★</span>
              <p className={styles['reviews__text']}>Il a refait tout le tableau de notre vieille maison, il nous a tout expliqué en langage clair, il a laissé le chantier propre, et le devis n'a pas bougé d'un euro. Un vrai pro, on recommande les yeux fermés.</p>
              <div className={`${styles['reviews__author']} ${styles['reviews__author--yellow']}`}>
                <i className={styles['reviews__avatar']}></i>
                <div>
                  <strong className={styles['reviews__name']}>D. Martin</strong>
                  <span className={styles['reviews__role']}>Propriétaire - Bernay</span>
                </div>
              </div>
            </article>
            <article className={styles['reviews__card']}>
              <span className={styles['reviews__stars']}>★★★★★</span>
              <p className={styles['reviews__text']}>Il nous a posé des spots dans le salon et l'éclairage extérieur, tout est câblé proprement, avec variateur, et il nous a tout expliqué avant de commencer. Travail soigné, devis respecté, on est ravis.</p>
              <div className={styles['reviews__author']}>
                <i className={styles['reviews__avatar']}></i>
                <div>
                  <strong className={styles['reviews__name']}>J. Dubois</strong>
                  <span className={styles['reviews__role']}>Mise aux normes tableau 200A</span>
                </div>
              </div>
            </article>
          </div>
          <div className={styles['reviews__add']}>
            <button className={styles['reviews__btn__add']} onClick={() => setOpen(true)}>Ajouter un témoignage</button>
          </div>
          <TestimonialModal open={open} onClose={onClose} />
        </section>
      </main>
  );
}
