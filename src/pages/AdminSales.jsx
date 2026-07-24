import { useEffect, useState } from "react";
import { getSalesAnalytics } from "../api/adminApi";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function AdminSales() {

    const [sales, setSales] = useState([]);

    useEffect(() => {
        loadSales();
    }, []);

    const loadSales = async () => {

        try {

            const res = await getSalesAnalytics();

            setSales(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const labels = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
    ];

    const revenueData = new Array(12).fill(0);

    sales.forEach(item => {

        revenueData[item._id.month - 1] = item.revenue;

    });

    const data = {

        labels,

        datasets: [

            {

                label: "Revenue",

                data: revenueData,

                backgroundColor: "#3B82F6"

            }

        ]

    };

    const options = {

        responsive: true,

        plugins: {

            legend: {

                position: "top"

            },

            title: {

                display: true,

                text: "Monthly Sales Analytics"

            }

        }

    };

    return (

        <div className="max-w-7xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-8">

                Sales Analytics

            </h1>

            <div className="bg-white shadow rounded-lg p-6">

                <Bar
                    data={data}
                    options={options}
                />

            </div>

        </div>

    );

}