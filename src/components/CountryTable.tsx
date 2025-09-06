import React, { useEffect, useState } from 'react'
import {
    Table, Thead, Tbody, Tr, Th, Td,
    Box, Text, Flex, Button, HStack
} from '@chakra-ui/react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchCountries } from '@/store/slices/dataSlice'

const PAGE_SIZE = 10

export default function CountryTable() {
    const dispatch = useAppDispatch()
    const { countries } = useAppSelector((s) => s.data)
    const [page, setPage] = useState(1)

    useEffect(() => {
        dispatch(fetchCountries())
    }, [dispatch])

    // Pagination calculations
    const totalPages = Math.ceil(countries.length / PAGE_SIZE)
    const startIndex = (page - 1) * PAGE_SIZE
    const paginatedData = countries.slice(startIndex, startIndex + PAGE_SIZE)

    return (
        <Box bg="#161b22" borderRadius="md" p={6} border="1px" borderColor="gray.700">
            <Flex justify="space-between" align="center" mb={4}>
                <Text fontSize="xl" fontWeight={600}>Country-Level Revenue</Text>
            </Flex>

            <Box overflowX="auto">
                <Table variant="simple">
                    <Thead>
                        <Tr>
                            <Th>Country</Th>
                            <Th>Product Name</Th>
                            <Th>Total Revenue (USD)</Th>
                            <Th>Transactions</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {paginatedData.map((c) => (
                            <Tr key={c.country} _hover={{ bg: '#1f2937' }}>
                                <Td>{c.country}</Td>
                                <Td color="gray.300">
                                    {c.products.slice(0, 3).join(', ')}
                                    {c.products.length > 3 ? '...' : ''}
                                </Td>
                                <Td color="gray.300">${c.totalRevenue}</Td>
                                <Td color="gray.300">{c.transactions}</Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </Box>

            {/* Pagination Controls */}
            <Flex justify="center" mt={4}>
                <HStack spacing={2}>
                    <Button
                        size="sm"
                        onClick={() => setPage((p) => Math.max(p - 1, 1))}
                        isDisabled={page === 1}
                    >
                        Previous
                    </Button>

                    {[...Array(totalPages)].map((_, i) => (
                        <Button
                            key={i}
                            size="sm"
                            variant={page === i + 1 ? 'solid' : 'outline'}
                            onClick={() => setPage(i + 1)}
                        >
                            {i + 1}
                        </Button>
                    ))}

                    <Button
                        size="sm"
                        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                        isDisabled={page === totalPages}
                    >
                        Next
                    </Button>
                </HStack>
            </Flex>
        </Box>
    )
}
