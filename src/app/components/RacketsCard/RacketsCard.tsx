import Link from "next/link";
import classNames from "classnames";

import styles from "./styles.module.scss";


interface Props {
    className?: string;
    id: string | number;
    name?: string;
    imageUrl: string;
}

export const RacketsCard: React.FC<Props> = ({className, id, name, imageUrl}) => {
    return (
        <Link href={`/rackets/${id}`} className={classNames(styles.card, className)}>
            <div className={styles.img}>
                <img src={imageUrl}/>
            </div>
            {name && (
                <div className={styles.title}>
                    {name}
                </div>
            )}
        </Link>
    )
}