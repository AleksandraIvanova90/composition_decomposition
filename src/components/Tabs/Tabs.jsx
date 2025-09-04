import Tab from './Tab.jsx'

// выводит навигацию по поисковым страницам
function Tabs() {

    return(
        <div className="tabs">
            <Tab title="Видеo" />
            <Tab title="Картинки" />
            <Tab title="Новости" />
            <Tab title="Карты" />
            <Tab title="Маркет" />
            <Tab title="Переводчик" />
            <Tab title="Эфир" />
            <Tab title="ещё" />
        </div>
    )

}

export default Tabs