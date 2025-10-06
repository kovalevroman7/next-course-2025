import styles from "./styles.module.scss";
import mocks from "../../../../public/mock";
import {redirect} from "next/navigation";

interface Params {
    id: string;
}

export async function generateStaticParams() {
    return [
        {id: '1'}, {id: '2'}, {id: '3'},
    ]
}

const RacketsDetailPage: React.FC<{ params: Promise<Params> }> = async ({params}) => {
    const { id } = await params;
    const item = mocks.find((item) => String(item.id) === id);

    if (!item) {
        redirect('/404');
    }

    return (
        <div className={styles.container}>
            <div className={styles.info}>
                <div className={styles.brand}>{item.brand.name}</div>
                <h1 className={styles.title}>{item.name}</h1>
                <div className={styles.description}>{item.description}</div>
            </div>
            <div className={styles.img}>
                <img src={item.imageUrl} />
            </div>
            <div className={styles.price}>€ {item.price}</div>
        </div>
    )
}

export default RacketsDetailPage;