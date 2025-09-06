import { Box, Container, Heading, VStack } from '@chakra-ui/react'
import CountryTable from '../components/CountryTable'
import TopProductsChart from '../components/TopProductsChart'
import MonthlySalesChart from '../components/MonthlySalesChart'
import RegionsChart from '../components/RegionsChart'


export default function SalesDashboard() {
    return (
        <Box minH="100vh" bg="#0d1117" px={{ base: 4, md: 10 }} py={8}>
            <Container maxW="7xl">
                <Heading mb={6}>Sales Dashboard</Heading>
                <VStack spacing={8} align="stretch">
                    <CountryTable />
                    <TopProductsChart />
                    <MonthlySalesChart />
                    <RegionsChart />
                </VStack>
            </Container>
        </Box>
    )
}