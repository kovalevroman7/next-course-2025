import mocks from "../../../../public/mock";
import Link from "next/link";
import {RacketsCard} from "@/app/components/RacketsCard/RacketsCard";

import styles from "./styles.module.scss";

export const RacketsList = () => {
    return (
        <div>
            <div className={styles.titleContainer}>
                <div className={styles.title}>Ракетки</div>
                <div>
                    <Link className={styles.all} href={"/rackets"}>Все</Link>
                </div>
            </div>
            <div className={styles.gallery}>
                {mocks.slice(0, 3).map((item) => (
                    <RacketsCard className={styles.galleryItem} key={item.id} {...item} />
                ))}
            </div>
        </div>
    )
}