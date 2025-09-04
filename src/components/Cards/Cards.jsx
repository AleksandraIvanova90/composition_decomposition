import Card from './Card.jsx'

//выводит все виджеты в виде карточек
function Cards() {

    return (
        <div className="cards">
            <Card title="Погода" />
            <Card title="Карта Германии" />
            <Card title="Эфир" />
            <Card title="Посещаемое" />
            <Card title="Телепрограмма" />
        </div>

    )
}

export default Cards