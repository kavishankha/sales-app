import type { AppProps } from 'next/app'
import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import { Provider } from 'react-redux'
import store from '../store'
import '../styles/globals.css'


const theme = extendTheme({
    styles: {
        global: {
            'html, body, #__next': {
                height: '100%',
                background: '#0d1117',
                color: '#fff',
            },
        },
    },
})


export default function App({ Component, pageProps }: AppProps) {
    return (
        <Provider store={store}>
            <ChakraProvider theme={theme}>
                <Component {...pageProps} />
            </ChakraProvider>
        </Provider>
    )
}