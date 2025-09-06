import React, { useEffect } from 'react'
import { Box, Text } from '@chakra-ui/react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LabelList } from 'recharts'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchMonthlySales } from '../store/slices/dataSlice'


export default function MonthlySalesChart() {
    const dispatch = useAppDispatch()
    const { monthlySales } = useAppSelector((s) => s.data)


    useEffect(() => {
        dispatch(fetchMonthlySales())
    }, [dispatch])


    return (
        <Box bg="#161b22" borderRadius="md" p={6} border="1px" borderColor="gray.700">
            <Text fontSize="xl" fontWeight={600} mb={4}>Monthly Sales Volume (Highlighting Highest Periods)</Text>
            <Box height="300px">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlySales}>
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="unitsSold" fill="#6b46c1">
                            <LabelList dataKey="units" position="top" />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    )
}