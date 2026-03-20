import styles from './CardPokemon.module.css';

function CardPokemon({ dados }) {
    return (
    <div className={styles.card}>
    <img src={dados.foto} className={styles.foto} 
    />
    <p className={styles.numero}>#{dados.id}</p>
    <h2 className={styles.nome}>{dados.nome}</h2>
    <p className={styles.texto}>Tipo: {dados.tipo}</p>
    <p className={styles.texto}>Poder: {dados.poder}</p>
    </div>
);
}

export default CardPokemon;
