import React, { useEffect } from 'react'
import { Box, Text } from '@chakra-ui/react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchTopProducts } from '../store/slices/dataSlice'

export default function TopProductsChart() {
    const dispatch = useAppDispatch()
    const { topProducts } = useAppSelector((s) => s.data)

    useEffect(() => {
        dispatch(fetchTopProducts())
    }, [dispatch])

    return (
        <Box bg="#161b22" borderRadius="md" p={6} border="1px" borderColor="gray.700">
            <Text fontSize="xl" fontWeight={600} mb={4}>
                Top 20 Frequently Purchased Products
            </Text>
            <Box
                height="800px"
                display="flex"
                justifyContent="center"
                alignItems="center"
            >
                <ResponsiveContainer width="90%" height="90%">
                    <BarChart
                        data={topProducts}
                        layout="vertical"
                        margin={{ left: 40, top: 20, bottom: 20 }}
                        barCategoryGap="20%"
                    >
                        <XAxis type="number" />
                        <YAxis
                            dataKey="productName"
                            type="category"
                            width={180}
                            tick={{ fontSize: 12 }}
                        />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="itemsSold" name="Items Sold" fill="#0d99ff" />
                        <Bar dataKey="stockQuantity" name="In Stock" fill="#22c1c3" />
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    )
}
