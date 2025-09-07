import axios from "axios"
import { productActions } from "../slices/ProductSlice"

export const getProducts = () => {
    return async (dispatch) => {
        const products = await axios.get('/products')
        dispatch(productActions.getProducts(products.data))
    }
}

export const addProduct = (productData) => {
    return async (dispatch) => {
        await axios.post('/products', productData)
        dispatch(productActions.addProduct(productData))
    }
}

export const updateProduct = (productData) => {
    return async (dispatch) => {
        console.log(productData)
        await axios.patch(`/products/${productData._id}`, productData)
        dispatch(productActions.updateProduct(productData))
    }
}

export const deleteProduct = (productId) => {
    return async (dispatch) => {
        await axios.delete(`/products/${productId}`)
        dispatch(productActions.deleteProduct({ _id: productId }))
    }
}