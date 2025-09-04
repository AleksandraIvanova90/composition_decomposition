// выводит рекламу, которая включает название, описание и опционально картинку
function Advertisement() {

    return(
        <div className="advertisement">
            <img src="src/assets/icons8-работа-100.png" />
            <div>Работа над ошибками</div>
            <span>Смотрите на Яндексе и запоминайте</span>
        </div>
    )
}

export default Advertisement