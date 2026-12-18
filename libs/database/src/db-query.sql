
-- - Customer ID
-- - Customer name
-- - Total successfully paid amount

SELECT customers.id, customers.name , COALESCE(SUM(payments.amount),0)
FROM customers 
LEFT JOIN orders on orders.customers_id = customers.id
LEFT JOIN payments ON payments.orders_id = orders.id 
        AND payments.paymentstatus = 'succeed'
GROUP BY customers.id, customers.name;