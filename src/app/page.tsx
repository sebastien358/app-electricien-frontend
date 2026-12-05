
import styles from "./page.module.scss";
import Image from "next/image";

import ImgHero  from '@/assets/images/img-hero.jpg'
import Link from "next/link";

export default function Home() {
  return (
      <div className={styles['page']}>
        <section className={styles['hero']}>
          <header className={styles['header']}>
            <span className={styles['logo']}>Delcel<svg className={styles['logo__bolt']} viewBox="0 0 24 24"><circle className={styles['logo__ring']} cx="12" cy="12" r="9"/><path className={styles['logo__flash']} d="M13 4L7 13h4l-1 7 7-10h-4z"/></svg>Elec</span>
            <input className={styles['header__toggle']} type="checkbox" id="menu" />
            <label className={styles['header__burger']} htmlFor="menu" aria-label="Menu">
              <span className={styles['header__burger-line']}></span><span className={styles['header__burger-line']}></span><span className={styles['header__burger-line']}></span>
            </label>
            <nav className={styles['header__nav']}>
              <Link className={styles['header__link']} href="#">Accueil</Link>
              <Link className={styles['header__link']} href="#">Services</Link>
              <Link className={styles['header__link']} href="#">Contact</Link>
              <Link className={`${styles['btn']} ${styles['btn--dark']}`} href="#">Demander un devis</Link>
            </nav>
          </header>

          <div className={styles['hero__top']}>
            <h1 className={styles['hero__title']}>Une électricité de confiance.<br />Un pro certifié.</h1>
            <div className={styles['hero__side']}>
              <p className={styles['hero__text']}>
                Services électriques résidentiels et commerciaux - tableau, rénovation et dépannage d'urgence, dans les normes, par un pro certifié.
              </p>
              <Link className={`${styles['btn']} ${styles['btn--yellow']}`} href="#">Découvrir nos services<span className={styles['btn__icon']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></Link>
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
              <span className={styles['hero__badge-label']}>Professionel certifié</span>
            </div>
            <div className={styles['hero__tags']}>
              <span className={`${styles['hero__tag']} ${styles['hero__tag--blue']}`}>Travail professionnel</span>
              <span className={`${styles['hero__tag']} ${styles['hero__tag--green']}`}>Travail soigné</span>
              <span className={`${styles['hero__tag']} ${styles['hero__tag--lime']}`}>Dépannage d'urgence le jour même</span>
            </div>
          </div>
        </section>

        <section className={styles['about']}>
          <div className={styles['about__top']}>
            <h2 className={styles['title']}>Electricians first.<br />Salespeople never.</h2>
            <p className={styles['about__text']}>Voltix started in 2009 with one truck and a simple rule: explain the job in plain language, price it honestly, and leave the panel labeled better than we found it. Sixteen years later that rule still runs the company.</p>
          </div>
          <div className={styles['about__grid']}>
            <div className={`${styles['about__image']} ${styles['about__image--left']}`}></div>
            <div className={`${styles['about__stat']} ${styles['about__stat--100']}`}>
              <strong className={styles['about__value']}>100%</strong>
              <span className={styles['about__label']}>Licensed electricians on every job</span>
            </div>
            <div className={`${styles['about__stat']} ${styles['about__stat--rating']}`}>
              <strong className={styles['about__value']}>4.9/5</strong>
              <span className={styles['about__label']}>Average review rating</span>
            </div>
            <div className={`${styles['about__image']} ${styles['about__image--right']}`}></div>
          </div>
        </section>

        <section className={styles['services']}>
          <div className={styles['section-head']}>
            <h2 className={styles['title']}>Complete electrical<br />solutions</h2>
            <a className={`${styles['btn']} ${styles['btn--yellow']} ${styles['btn--sm']}`} href="#">View all Service <span className={styles['btn__icon']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></a>
          </div>
          <div className={styles['services__list']}>
            <article className={`${styles['services__card']} ${styles['services__card--panel']}`}>
              <span className={styles['services__arrow']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
              <div className={styles['services__body']}>
                <h3 className={styles['services__title']}>Panel upgrades</h3>
                <p className={styles['services__text']}>Replace an aging fuse box or undersized panel with capacity for modern loads.</p>
              </div>
            </article>
            <article className={`${styles['services__card']} ${styles['services__card--wiring']}`}>
              <span className={styles['services__arrow']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
              <div className={styles['services__body']}>
                <h3 className={styles['services__title']}>Whole-home rewiring</h3>
                <p className={styles['services__text']}>Full or partial rewires for older homes still running knob-and-tube or aluminum.</p>
              </div>
            </article>
            <article className={`${styles['services__card']} ${styles['services__card--lighting']}`}>
              <span className={styles['services__arrow']}><svg className={styles['icon-arrow']} viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
              <div className={styles['services__body']}>
                <h3 className={styles['services__title']}>Lighting design &amp; install</h3>
                <p className={styles['services__text']}>Recessed lighting, dimmer circuits, and outdoor lighting, wired and trimmed clean.</p>
              </div>
            </article>
          </div>
        </section>

        <section className={styles['features']}>
          <div className={styles['features__stage']}>
            <div className={styles['features__head']}>
              <h2 className={styles['title']}>Four things every client<br />gets, no exceptions.</h2>
              <p className={styles['features__intro']}>We're not the cheapest quote you'll get - we're the one that doesn't call you back in six months.</p>
            </div>
            <div className={styles['features__image']}></div>
            <div className={`${styles['features__item']} ${styles['features__item--1']}`}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>Safety first</h3><p className={styles['features__text']}>We follow strict safety standards to protect your property and loved ones.</p></div>
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--2']}`}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>Skilled Experts</h3><p className={styles['features__text']}>Our licensed electricians bring expertise and experience to every project.</p></div>
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--3']}`}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>24/7 Support</h3><p className={styles['features__text']}>Electrical emergencies can happen anytime. We're always here to help.</p></div>
            </div>
            <div className={`${styles['features__item']} ${styles['features__item--4']}`}>
              <span className={styles['features__icon']}><svg className={styles['features__shield']} viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg></span>
              <div><h3 className={styles['features__title']}>Transparent Pricing</h3><p className={styles['features__text']}>No hidden fees. We provide honest estimates and competitive rates.</p></div>
            </div>
          </div>
        </section>

        <section className={styles['reviews']}>
          <div className={styles['section-head']}>
            <h2 className={styles['title']}>Trusted by homeowners in<br />their toughest moments.</h2>
            <div className={styles['reviews__nav']}>
              <button className={styles['reviews__btn']} type="button">&larr;</button>
              <button className={`${styles['reviews__btn']} ${styles['reviews__btn--active']}`} type="button">&rarr;</button>
            </div>
          </div>
          <div className={styles['reviews__list']}>
            <article className={styles['reviews__card']}>
              <span className={styles['reviews__stars']}>★★★★★</span>
              <p className={styles['reviews__text']}>Panel was sparking at 11pm and someone was at our door in forty minutes. Fixed it right, didn't upsell us on anything we didn't need.</p>
              <div className={styles['reviews__author']}>
                <i className={styles['reviews__avatar']}></i>
                <div><strong className={styles['reviews__name']}>J. Okafor</strong><span className={styles['reviews__role']}>200a panel upgrade</span></div>
              </div>
            </article>
            <article className={styles['reviews__card']}>
              <span className={styles['reviews__stars']}>★★★★★</span>
              <p className={styles['reviews__text']}>They rewired our whole first floor after we found aluminum wiring during a sale inspection. Explained every circuit, finished in three days, and the panel is labeled better than any electrician job we've ever had.</p>
              <div className={`${styles['reviews__author']} ${styles['reviews__author--yellow']}`}>
                <i className={styles['reviews__avatar']}></i>
                <div><strong className={styles['reviews__name']}>Dana Marchetti</strong><span className={styles['reviews__role']}>Homeowner - Sellwood</span></div>
              </div>
            </article>
            <article className={styles['reviews__card']}>
              <span className={styles['reviews__stars']}>★★★★★</span>
              <p className={styles['reviews__text']}>Got three quotes for our panel upgrade. Copperline was the only one that put everything in writing before starting.</p>
              <div className={styles['reviews__author']}>
                <i className={styles['reviews__avatar']}></i>
                <div><strong className={styles['reviews__name']}>R. Huang</strong><span className={styles['reviews__role']}>commercial tenant build</span></div>
              </div>
            </article>
          </div>
        </section>

        <section className={styles['cta']}>
          <div className={styles['cta__box']}>
            <div className={styles['cta__photo']}></div>
            <div className={styles['cta__content']}>
              <h2 className={styles['cta__title']}>Have a job that needs a<br />licensed electrician?</h2>
              <a className={styles['cta__phone']} href="tel:0142114358">01-421-14358 <span className={styles['cta__phone-icon']}>✆</span></a>
            </div>
            <span className={styles['cta__watermark']}>Voltix</span>
          </div>
        </section>

        <footer className={styles['footer']}>
          <div className={styles['footer__top']}>
            <div className={styles['footer__brand']}>
              <span className={styles['logo']}>V<svg className={styles['logo__bolt']} viewBox="0 0 24 24"><circle className={styles['logo__ring']} cx="12" cy="12" r="9"/><path className={styles['logo__flash']} d="M13 4L7 13h4l-1 7 7-10h-4z"/></svg>ltix</span>
              <p className={styles['footer__text']}>Licensed residential and commercial electricians serving the Portland metro since 2009.</p>
            </div>
            <div className={styles['footer__links']}>
              <div className={styles['footer__col']}>
                <a className={styles['footer__link']} href="#">About</a>
                <a className={styles['footer__link']} href="#">Services</a>
                <a className={styles['footer__link']} href="#">Faq's</a>
                <a className={styles['footer__link']} href="#">Contact</a>
              </div>
              <div className={styles['footer__col']}>
                <a className={styles['footer__link']} href="#">Panel upgrades</a>
                <a className={styles['footer__link']} href="#">Rewiring</a>
                <a className={styles['footer__link']} href="#">EV chargers</a>
                <a className={styles['footer__link']} href="#">Emergency repairs</a>
              </div>
            </div>
          </div>
          <div className={styles['footer__bottom']}>
            <div className={styles['footer__socials']}>
              <a className={styles['footer__social']} href="#">f</a>
              <a className={styles['footer__social']} href="#">X</a>
              <a className={styles['footer__social']} href="#">◎</a>
            </div>
            <span className={styles['footer__copy']}>Copyright @PenoLab. All rights reserved.</span>
          </div>
        </footer>

      </div>
  );
}
