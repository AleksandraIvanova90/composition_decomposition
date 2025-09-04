import ExchangeRate from './ExchangeRate.jsx'
import News from "./News.jsx"
import NewsSection from './NewsSection.jsx'

// выводит навигацию по новостям, список новостей и курс валют
function NewsBlock() {
     return(
        <div className="news_block">
            <div className="news_sections">
                <NewsSection title="Сейчас в СМИ" />
                <NewsSection title="в Германии" />
                <NewsSection title="Рекомендуем" />
                <NewsSection title="04 сентября, четверг 12:31" />
            </div>
            <div className="news_list">
                <News src="src/assets/News_icon-icons.com_74697.png" text="Путин упростил получение автомобильных номеров" />
                <News src="src/assets/News_icon-icons.com_74697.png"text="В команде Зеленского раскрыли план реформ на Украине" />
                <News src="src/assets/News_icon-icons.com_74697.png" text='"Турпомощь" прокомментировала гибель десятка россиян в Анталье' />
                <News src="src/assets/News_icon-icons.com_74697.png" text="Суд закрыл дело Демпартии США против России" />
                <News src="src/assets/News_icon-icons.com_74697.png" text="На украине прзвали создать ракеты для удара по Москве" />
            </div>
            <div className="news_exchange-rate">
                <ExchangeRate firstCurrency="USD" secondCurrency="MOEX" rate="63.52" change="+0.09"  />
                <ExchangeRate firstCurrency="EUR" secondCurrency="MOEX" rate="70.86" change="+0.14"  />
                <ExchangeRate firstCurrency="НЕФТЬ" secondCurrency="MOEX" rate="64.90" change="+1.63%"  />
            </div>

        </div>     
    )
}

export default NewsBlock