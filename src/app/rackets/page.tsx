import styles from "./styles.module.scss";

import mocks from "../../../public/mock";
import {RacketsCard} from "@/app/components/RacketsCard/RacketsCard";

const RacketsPage = () => {
    return (
        <div className={styles.container}>
            <div className={styles.filters}>
                <div className={styles.filterTitle}>Бренд</div>
                <ul>
                    <li>All</li>
                    <li>Head</li>
                    <li>Yonex</li>
                </ul>
            </div>
            <div className={styles.content}>
                <h1>Ракетки</h1>
                <div className={styles.gallery}>
                    {mocks.slice(0, 3).map((item) => (
                        <RacketsCard className={styles.galleryItem} key={item.id} {...item} />
                    ))}
                </div>
            </div>
        </div>
    )
}
export default RacketsPage;