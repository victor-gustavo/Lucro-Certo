const marketplace = document.querySelector('#marketplace')
const productCost = document.querySelector('#product-cost')
const packingCost = document.querySelector('#packing-cost')
const salePrice = document.querySelector('#sale-price')
const tax = document.querySelector('#tax')
const feeInformation = document.querySelector('#fe-information')
const categoryMl = document.querySelector('.variable-cost-ml')
const categoryShopee = document.querySelector('.variable-cost-shopee')
const categoryTiktok = document.querySelector('.variable-cost-tiktok')
const categoryAmazon = document.querySelector('.variable-cost-amazon')
const containerVariableCost = document.querySelector('#variable-cost')
const buttonCalculate = document.querySelector('form')

productCost.addEventListener('input', () =>{
    let value = productCost.value
    productCost.value = formatCurrency(regexRejectNumber(value))
})

packingCost.addEventListener('input', () =>{
    let value = packingCost.value
    packingCost.value = formatCurrency(regexRejectNumber(value))
})  

salePrice.addEventListener('input', () =>{
    let value = salePrice.value
    salePrice.value = formatCurrency(regexRejectNumber(value))
})

function regexRejectNumber(input){
    const regex = /\D+/g
    let value = input.replace(regex, '')

    return value
}

function formatCurrency(valor){
    let value = valor/100

    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })    
}

function formatValue(valor){
    return Number(valor.replace(/[^\d,-]/g, '').replace(',', '.'))
}

function hidePlattaform(){
    categoryMl.classList.add('none')
    categoryShopee.classList.add('none')
    categoryTiktok.classList.add('none')
    categoryAmazon.classList.add('none')
}

marketplace.addEventListener('change', () =>{
    ocultarPlataforma()

    switch(marketplace.value){
        case 'ML':
            categoryMl.classList.remove('none')
            break
        case 'Shopee':
            categoryShopee.classList.remove('none')
            break
        case 'Tiktok':
            categoryTiktok.classList.remove('none')
            break
        case 'Amazon':
            categoryAmazon.classList.remove('none')
            break
        default:
            alert('Não funcionou')
            break
    }   
})

function calculateFixedCosts(salePrice, productCost, packingCost, tax){
    let liquid = salePrice - (productCost + packingCost + salePrice * (tax / 100))

    return liquid
}

buttonCalculate.addEventListener('submit', (event) =>{
    event.preventDefault()

    console.log(calculateFixedCosts(formatValue(salePrice.value), formatValue(productCost.value), formatValue(packingCost.value), tax.value))
})


