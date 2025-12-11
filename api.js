const MOEDAS = ['bitcoin', 'ethereum', 'cardano', 'dogecoin', 'litecoin']
const API_URL = 'https://api.coingecko.com/api/v3/simple/price'

export async function buscarPrecos() {

    const ids = MOEDAS.join(',')
    const url = `${API_URL}?ids=${ids}&vs_currencies=brl`
    const response = await fetch(url)
    const data = await response.json()
    
    return data
}

