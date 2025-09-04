//выводит курс валют
function ExchangeRate(props) {
    return(
        <div className="rate">{props.firstCurrency} {props.secondCurrency} {props.rate} {props.change}</div>

    )
}

export default ExchangeRate