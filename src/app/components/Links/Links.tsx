'use client';

import Link from "next/link";
import {usePathname} from "next/navigation";
import classNames from "classnames";

import styles from "./Links.module.scss"

export const Links = () => {
    const pathname = usePathname();
    return (
        <div className={styles.links}>
            <Link className={classNames({[styles.active]: pathname === '/'})} href="/">Главная</Link>
            <Link className={classNames({[styles.active]: pathname === '/rackets'})} href="/rackets">Ракетки</Link>
        </div>
    )
}