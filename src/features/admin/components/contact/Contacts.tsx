"use client"

import styles from './Contacts.module.scss'

import {useContactAdminStore} from "@/stores/admin/contactAdmin.store";
import {Eye, EyeOff, Reply, Trash2} from "lucide-react";
import {useEffect} from "react";
import Link from "next/link";

export default function Contacts() {

    const { contactList, previousPage, nextPage, contactIsRead, contactDelete, contacts, isLoading, current, pages } = useContactAdminStore()

    useEffect(() => {
        contactList()
    }, [contactList]);

    const formatedDate = (date: string) => {
        if (!date) return
        const d = new Date(date)
        return Intl.DateTimeFormat('fr-FR').format(d)
    }

    const isRead = async (id: number) => {
        try {
            await contactIsRead(id)
        } catch (err: any) {
            console.error(err)
            throw err
        }
    }

    const deleteContact = async (id: number) => {
        try {
            await contactDelete(id)
        } catch (err: any) {
            console.error(err)
            throw err
        }
    }

    return (
        <main className={styles['page']}>
            <section className={styles['reviews']}>
                <div className={styles['reviews__head']}>
                    <h2 className={styles['title']}>
                        <>Gestion des contacts<br />Vos demandes de devis, à lire et à traiter.</>
                    </h2>

                    <div className={styles['reviews__nav']}>
                        <button className={`${current === 1 ? styles['reviews__btn'] : styles['reviews__btn--active']}`} disabled={current === 1} onClick={previousPage}>&larr;</button>
                        <button className={`${current === pages ? styles['reviews__btn'] : styles['reviews__btn--active']}`} disabled={current === pages} onClick={nextPage}>&rarr;</button>
                    </div>
                </div>
                {isLoading ? (
                    <div className={styles['reviews-loader']}>
                        <span className={styles['loader']}></span>
                    </div>
                ) : !isLoading && contacts.length > 0 ? (
                    <div className={styles['reviews__list']}>
                        {contacts.map((c: any) =>
                            <article key={c.id} className={styles['reviews__card']}>

                                <div className={styles['reviews__row']}>
                                    <div className={styles['reviews__management']}>
                                        <Trash2 className={styles['reviews__trash']} onClick={() => deleteContact(c.id)} />
                                        {c.isRead ? (
                                            <Eye className={styles['reviews__isRead__eye--active']} />
                                        ) : (
                                            <EyeOff className={styles['reviews__isRead__eye']} onClick={() => isRead(c.id)} />
                                        )}
                                    </div>
                                    <small className={styles['reviews__project']}>Projet : {c.projectType}</small>
                                </div>

                                <div className={styles['reviews__message']}>
                                    <p className={styles['reviews__message--text']}>{c.message}</p>
                                </div>

                                <Link
                                    className={styles['reviews__reply']}
                                    href={`https://mail.google.com/mail/u/0/?view=cm&fs=1&to=${c.email}&su=${encodeURIComponent(`Re: ${c.projectType}`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={`Répondre à ${c.email}`}
                                >
                                    <Reply />
                                </Link>

                                <div className={styles['reviews__author']}>
                                    <div>
                                        <strong className={styles['reviews__name']}>{c.name}</strong>
                                        <span className={styles['reviews__role']}>{formatedDate(c.createdAt)}</span>
                                    </div>
                                </div>
                            </article>
                        )}
                    </div>
                ) : (
                    <div className={styles['reviews__empty']}>
                        <span>Aucun message pour le moment.</span>
                    </div>
                )}
            </section>
        </main>
    )
}