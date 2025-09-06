import React, { useEffect } from 'react'
import { Box, Text } from '@chakra-ui/react'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchRegions } from '../store/slices/dataSlice'

export default function RegionsChart() {
    const dispatch = useAppDispatch()
    const { regions } = useAppSelector((s) => s.data)

    useEffect(() => {
        dispatch(fetchRegions())
    }, [dispatch])

    return (
        <Box bg="#161b22" borderRadius="md" p={6} border="1px" borderColor="gray.700">
            <Text fontSize="xl" fontWeight={600} mb={4}>
                Top 30 Regions by Revenue and Items Sold
            </Text>
            <Box height="400px">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={regions} margin={{ left: 20, bottom: 60 }}>
                        <XAxis
                            dataKey="region"
                            interval={0}
                            angle={-45}
                            textAnchor="end"
                            height={80}
                        />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip
                            formatter={(value: any) =>
                                typeof value === 'number' ? value.toLocaleString() : value
                            }
                        />
                        <Legend />
                        <Bar
                            yAxisId="left"
                            dataKey="revenueUSD"
                            name="Revenue (USD)"
                            fill="#9f7aea"
                        />
                        <Bar
                            yAxisId="right"
                            dataKey="itemsSold"
                            name="Items Sold"
                            fill="#f687b3"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    )
}
