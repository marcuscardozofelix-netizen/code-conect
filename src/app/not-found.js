import { Heading } from "@/app/components/Heading";
import { ArrowBack } from "@/app/components/icons/ArrowBack";
import Image from "next/image";
import Link from "next/link";

import styles from './error/error.module.css'
import banner from '@/app/error/404.png'

export default async function NotFound() {
  return (
    <div className={styles.container}>
      <Image src={banner}/>
      <Heading>Opa! Ocorreu um erro.</Heading>
      <p className={styles.text}>Não conseguimos carregar a página, volte para seguir navegando.</p>
      <Link href="/">
        Voltar ao feed <ArrowBack color='#81FE88'/>
      </Link>
    </div>
  )
}