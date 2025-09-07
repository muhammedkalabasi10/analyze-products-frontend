import { createSlice } from '@reduxjs/toolkit'

const productSlice = createSlice({
    name: 'products',
    initialState: {
        products:[{
            _id: "",
            partnerId: "",
            barkod: "",
            komisyon: 0,
            modelKodu: "",
            urunRengi: "",
            beden: "",
            boyut: "",
            cinsiyet: "",
            marka: "",
            kategori: "",
            stokKodu: "",
            ad: "",
            aciklama: "",
            piyasaFiyat: 0,
            satisFiyat: 0,
            buyboxFiyat: 0,
            stok: 0,
            KDV: 0,
            desi: 0,
            gorsel1: "",
            gorsel2: "",
            gorsel3: "",
            gorsel4: "",
            gorsel5: "",
            gorsel6: "",
            gorsel7: "",
            gorsel8: "",
            sevkiyatSuresi: 0,
            sevkiyatTipi: "",
            durum: "",
            neYapmaliyim: "",
            trendyolLinki: "",
            alisFiyati: 0,
            KDVAlis: 0
        }]
    },
    reducers: {
        getProducts(state, action){
            state.products = action.payload
        },
        addProduct(state, action){
            state.products.push({
                _id: action.payload._id,
                partnerId: action.payload.partnerId,
                barkod: action.payload.barkod,
                komisyon: action.payload.komisyon,
                modelKodu: action.payload.modelKodu,
                urunRengi: action.payload.urunRengi,
                beden: action.payload.beden,
                boyut: action.payload.boyut,
                cinsiyet: action.payload.cinsiyet,
                marka: action.payload.marka,
                kategori: action.payload.kategori,
                stokKodu: action.payload.stokKodu,
                ad: action.payload.ad,
                aciklama: action.payload.aciklama,
                piyasaFiyat: action.payload.piyasaFiyat,
                satisFiyat: action.payload.satisFiyat,
                buyboxFiyat: action.payload.buyboxFiyat,
                stok: action.payload.stok,
                KDVSatis: action.payload.KDVSatis,
                desi: action.payload.desi,
                gorsel1: action.payload.gorsel1,
                gorsel2: action.payload.gorsel2,
                gorsel3: action.payload.gorsel3,
                gorsel4: action.payload.gorsel4,
                gorsel5: action.payload.gorsel5,
                gorsel6: action.payload.gorsel6,
                gorsel7: action.payload.gorsel7,
                gorsel8: action.payload.gorsel8,
                sevkiyatSuresi: action.payload.sevkiyatSuresi,
                sevkiyatTipi: action.payload.sevkiyatTipi,
                durum: action.payload.durum,
                neYapmaliyim: action.payload.neYapmaliyim,
                trendyolLinki: action.payload.trendyolLinki,
                alisFiyati: action.payload.alisFiyati,
                KDVAlis: action.payload.KDVAlis
            })
        },
        updateProduct(state, action){
            const updatedItem = state.products.find((product) => product._id == action.payload._id)
            updatedItem.partnerId = action.payload.partnerId
            updatedItem.barkod = action.payload.barkod
            updatedItem.komisyon = action.payload.komisyon
            updatedItem.modelKodu = action.payload.modelKodu
            updatedItem.urunRengi = action.payload.urunRengi
            updatedItem.beden = action.payload.beden
            updatedItem.boyut = action.payload.boyut
            updatedItem.cinsiyet = action.payload.cinsiyet
            updatedItem.marka = action.payload.marka
            updatedItem.kategori = action.payload.kategori
            updatedItem.stokKodu = action.payload.stokKodu
            updatedItem.ad = action.payload.ad
            updatedItem.aciklama = action.payload.aciklama
            updatedItem.piyasaFiyat = action.payload.piyasaFiyat
            updatedItem.satisFiyat = action.payload.satisFiyat
            updatedItem.buyboxFiyat = action.payload.buyboxFiyat
            updatedItem.stok = action.payload.stok
            updatedItem.KDVSatis = action.payload.KDVSatis
            updatedItem.desi = action.payload.desi
            updatedItem.gorsel1 = action.payload.gorsel1
            updatedItem.gorsel2 = action.payload.gorsel2
            updatedItem.gorsel3 = action.payload.gorsel3
            updatedItem.gorsel4 = action.payload.gorsel4
            updatedItem.gorsel5 = action.payload.gorsel5
            updatedItem.gorsel6 = action.payload.gorsel6
            updatedItem.gorsel7 = action.payload.gorsel7
            updatedItem.gorsel8 = action.payload.gorsel8
            updatedItem.sevkiyatSuresi = action.payload.sevkiyatSuresi
            updatedItem.sevkiyatTipi = action.payload.sevkiyatTipi
            updatedItem.durum = action.payload.durum
            updatedItem.neYapmaliyim = action.payload.neYapmaliyim
            updatedItem.trendyolLinki = action.payload.trendyolLinki
            updatedItem.alisFiyati = action.payload.alisFiyati
            updatedItem.KDVAlis = action.payload.KDVAlis
        },
        deleteProduct(state, action){
            state.products.filter((product) => product._id !== action.payload._id)
        }
    }
})

export const productActions = productSlice.actions
export default productSlice