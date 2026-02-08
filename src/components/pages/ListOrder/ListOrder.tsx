import { useEffect, useState } from "react";
import { getOrders, updateOrder } from "../../../services/orders.service";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../ui/Button";
import styles from "./ListOrder.module.css";
import type { IOrder } from "../../../types/order";
import { removeLocalStorage } from "../../../utils/storage";

const ListOrder = () => {
  const [orders, setOrders] = useState([]);
  const [refetchOrder, setRefetchOrder] = useState(true);

  useEffect(() => {
    if (refetchOrder) {
      const fetchOrders = async () => {
        const result = await getOrders();
        setOrders(result.data);
      };
      fetchOrders();
      setRefetchOrder(false);
    }
  }, [refetchOrder]);

  const handleCompleteOrder = async (id: string) => {
    await updateOrder(id, { status: "COMPLETED" }).then(() => {
      setRefetchOrder(true);
    });
  };

  const navigate = useNavigate();

  const handleLogout = () => {
    removeLocalStorage("auth");
    return navigate("/login");
  };

  return (
    <main className={styles.order}>
      <section className={styles.header}>
        <h1 className={styles.title}>Orders</h1>
        <div className={styles.button}>
          <Link to="/create">
            <Button>Create</Button>
          </Link>
          <Button color="secondary" onClick={handleLogout}>
            LogOut
          </Button>
        </div>
      </section>
      <section>
        <table
          className={styles.table}
          border={1}
          cellSpacing={0}
          cellPadding={0}
        >
          <thead>
            <tr>
              <th>NO</th>
              <th>Customer Name</th>
              <th>Table</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order: IOrder, index: number) => (
              <tr key={order.id}>
                <td>{index + 1}</td>
                <td>{order.customer_name}</td>
                <td>{order.table_number}</td>
                <td>{order.total}</td>
                <td>{order.status}</td>
                <td className={styles.action}>
                  <Link to={`/orders/${order.id}`}>
                    <Button>Detail</Button>
                  </Link>
                  {order.status === "PROCESSING" && (
                    <Button onClick={() => handleCompleteOrder(order.id)}>
                      Completed
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
};

export default ListOrder;
