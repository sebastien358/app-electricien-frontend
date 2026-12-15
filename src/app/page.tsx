"use client"

import styles from "./page.module.scss";

import ImgHero from '@/assets/images/img-hero.jpg'
import ImgCablesElec from '@/assets/images/img-cables.webp'
import ImgTableau from '@/assets/images/tableau-elec.jpeg'
import ImgRecharged from '@/assets/images/recharged-car.jpg'
import ImgLightFixture from '@/assets/images/light-fixture.jpg'
import ImgRenovElec from '@/assets/images/renov-elec.jpg'
import ImgFeature from '@/assets/images/img-feature.jpeg'
import Reviews from "@/components/reviews/Reviews";
import {useTestimonialStore} from "@/stores/testimonial.store";
import {useCallback, useEffect, useRef} from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";

gsap.registerPlugin(ScrollTrigger);

{/* Services */}

const services = [
  {id: 1, title: 'Installation de borne de recharge', text: 'Rechargez votre voiture électrique à la maison, en toute sécurité, avec une borne adaptée à votre installation et à votre véhicule.', image: ImgRecharged, alt: 'Borne de recharge pour voiture électrique'},
  {id: 2, title: 'Rénovation électrique complète', text: 'Rénovation complète ou partielle pour les maisons anciennes encore en câblage ancien ou en aluminium.', image: ImgRenovElec, alt: 'Rénovation électrique'},
  {id: 3, title: 'Éclairage design &amp; installation', text: 'Spots encastrés, circuits avec variateur et éclairage extérieur, câblés et finis proprement.', image: ImgLightFixture, alt: 'Tableau électrique nouvelle norme'}
]

export default function Page() {

  {/* Store Testimonials */}

  const { testimonialListHero, testimonialList, previousPage, nextPage, testimonials, testimonialHero, averageRating, current, pages, isLoading } = useTestimonialStore()

  useEffect(() => {
    testimonialListHero()
  }, [testimonialListHero]);

  useEffect(() => {
    testimonialList()
  }, [testimonialList]);

  /* ANIMATION HERO - FONCTION ENTIERE + TIMELINE */

  /* ===== useRef ENTIER - HERO ===== */
  const heroTitleRef = useRef<HTMLDivElement | null>(null);
  const heroTextRef = useRef<HTMLDivElement | null>(null);
  const heroBtnRef = useRef<HTMLAnchorElement | null>(null);
  /* ================================ */

  /* ===== useRef ENTIER - SERVICES ===== */
  const servicesListRef = useRef<HTMLDivElement | null>(null);
  /* ================================ */

  /* ===== useRef ENTIER - FEATURES ===== */
  const featureListRef = useRef<HTMLDivElement | null>(null);
  const featureItem1Ref = useRef<HTMLDivElement | null>(null);
  const featureItem2Ref = useRef<HTMLDivElement | null>(null);
  const featureItem3Ref = useRef<HTMLDivElement | null>(null);
  const featureItem4Ref = useRef<HTMLDivElement | null>(null);
  /* ================================ */

  const animHero = useCallback(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

    const tl = gsap.timeline({ defaults: { ease: "power2.out", delay: 0.3 } });

    tl.from(heroTitleRef.current, {
      y: isMobile ? 8 : 12,
      opacity: 0,
      duration: isMobile ? 0.5 : 0.7,
    })
    .from(heroTextRef.current, {
      y: isMobile ? 6 : 10,
      opacity: 0,
      duration: isMobile ? 0.5 : 0.6,
    }, "-=0.4")
    .from(heroBtnRef.current, {
      opacity: 0,
      duration: 0.5,
    }, "-=0.3");
  }, []);

  const animService = useCallback(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

    if (!servicesListRef.current) return

    gsap.from(servicesListRef.current?.children, {
      y: isMobile ? 8 : 12,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: servicesListRef.current,
        start: "top 80%"
      }
    });
  }, []);

  const animFeature = useCallback(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: featureListRef.current,
        start: "top 85%",
      },
      defaults: { ease: 'power2.out' }
    });

    tl.from(featureItem1Ref.current, {
      opacity: 0,
      x: isMobile ? 6 : 10,
      duration: 0.6,
    })

    .from(featureItem2Ref.current, {
      opacity: 0,
      x: isMobile ? 6 : 10,
      duration: 0.6,
    }, '-=0.4')

    .from(featureItem3Ref.current, {
      opacity: 0,
      x: isMobile ? 6 : 10,
      duration: 0.6,
    }, '-=0.4')

    .from(featureItem4Ref.current, {
      opacity: 0,
      x: isMobile ? 6 : 10,
      duration: 0.6,
    }, '-=0.4');
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animHero();
      animService()
      animFeature()
    });
    return () => ctx.revert();
  }, [animHero, animService, animFeature]);

  return (
      <main className={styles['page']}>
        {/* HERO */}
        <section className={styles['hero']}>
          <div className={styles['hero__top']}>
            <h1 className={styles['hero__title']} ref={heroTitleRef}>Une électricité de confiance.<br />Un pro certifié.</h1>
            <div className={styles['hero__side']}>
              <p className={styles['hero__text']} ref={heroTextRef}>
                Services électriques résidentiels et commerciaux - tableau, rénovation et dépannage d'urgence, dans les normes, par un pro certifié.
              </p>
              <Link className={`${styles['btn']} ${styles['btn--yellow']}`} href="/services" ref={heroBtnRef}>Découvrir nos services<span className={styles['btn__icon']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></Link>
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
                {testimonialHero.map((t: any) =>
                    <div key={t.id}>
                      {t.pictures.length > 0 ? (
                          <Image
                              src={t?.pictures?.[0]?.url}
                              alt="Photo des clients"
                              className={styles['hero__avatar']}
                              height={32}
                              width={32}
                          />
                      ) : (
                          <i className={styles['hero__avatar']}></i>
                      )}
                    </div>
                )}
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
          <div className={styles['about__grid']} >
            <div className={`${styles['about__image']} ${styles['about__image--left']}`}>
              <Image src={ImgCablesElec} alt={'Image de câbles électriques'} width={1200} height={800} />
            </div>
            <div className={`${styles['about__stat']} ${styles['about__stat--100']}`}>
              <strong className={styles['about__value']}>100%</strong>
              <span className={styles['about__label']}>Un pro certifié sur chaque chantier</span>
            </div>
            <div className={`${styles['about__stat']} ${styles['about__stat--rating']}`}>
              <strong className={styles['about__value']}>{averageRating}/5</strong>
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
          <div className={styles['services__list']} ref={servicesListRef}>
            {services.map((s: any) =>
                <article key={s.id} className={`${styles['services__card']} ${styles['services__card--panel']}`}>
                  <Image src={s.image} alt={s.alt} width={1200} height={800} />
                  <span className={styles['services__arrow']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
                  <div className={styles['services__body']}>
                    <h3 className={styles['services__title']}>{s.title}</h3>
                    <p className={styles['services__text']}>{s.text}</p>
                  </div>
                </article>
            )}
          </div>
        </section>
        {/* FEATURES */}
        <section className={styles['features']}>
          <div className={styles['features__stage']} ref={featureListRef}>
            <div className={styles['features__head']}>
              <h2 className={styles['title']}>Quatre garanties<br />sans exception.</h2>
              <p className={styles['features__intro']}>Nous ne sommes pas le devis le moins cher que vous aurez - nous sommes celui qui ne vous fera pas rappeler dans six mois.</p>
            </div>
            <div className={styles['features__image']}>
              <Image src={ImgFeature} alt={'Tableau électrique nouvelle norme'} width={1200} height={800} />
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--1']}`} ref={featureItem1Ref}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>La sécurité d'abord</h3><p className={styles['features__text']}>Nous suivons des normes de sécurité strictes pour protéger votre propriété et vos proches.</p></div>
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--2']}`} ref={featureItem2Ref}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>Un pro qualifié</h3><p className={styles['features__text']}>Notre pro certifié apporte expertise et expérience à chaque chantier.</p></div>
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--3']}`} ref={featureItem3Ref}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>Assistance 24h/24, 7j/7</h3><p className={styles['features__text']}>Les urgences électriques peuvent arriver à tout moment. Nous sommes toujours là pour vous aider.</p></div>
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--4']}`} ref={featureItem4Ref}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>Tarifs transparents</h3><p className={styles['features__text']}>Pas de frais cachés. Nous fournissons des devis honnêtes et des tarifs compétitifs.</p></div>
            </div>
          </div>
        </section>
        {/* REVIEWS */}
        <div className={styles['reviews']}>
          <Reviews
              previousPage={previousPage}
              nextPage={nextPage}
              testimonials={testimonials}
              isLoading={isLoading}
              current={current}
              pages={pages}
          />
        </div>
      </main>
  );
}
