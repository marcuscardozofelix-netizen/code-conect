import Image from  'next/image'
import styles from './aside.module.css'

import logo from './logo curso node.png'

export const Aside = () => {
    return (<aside className={styles.aside}>
        {/*<img src="/logo curso node.png" alt="Logo da Code Connect" /> */}
        <Image src={logo} alt="Logo da Code Connect"/>
    </aside> )
} 