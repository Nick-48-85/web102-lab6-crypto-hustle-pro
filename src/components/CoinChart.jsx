import { useEffect, useState } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Label,
} from "recharts"

const API_KEY = import.meta.env.VITE_APP_API_KEY

const CoinChart = ({ symbol, market }) => {
  const [histData, setHistData] = useState(null)

  const cleanData = (data) => {
    let filteredData = []
    let countDays = 0
    for (const item of data) {
      let accurateDay = new Date()
      accurateDay.setDate(accurateDay.getDate() - countDays)
      filteredData.push({
        time: accurateDay.toLocaleDateString("en-US"),
        "open price": item.open,
      })
      countDays++
    }
    return filteredData.reverse()
  }

  useEffect(() => {
    const getCoinHist = async () => {
      const res = await fetch(
        `https://min-api.cryptocompare.com/data/v2/histoday?fsym=${symbol}&tsym=USD&limit=30&e=${market ?? "CCCAGG"}&api_key=${API_KEY}`
      )
      const data = await res.json()
      if (data?.Data?.Data) {
        setHistData(cleanData(data.Data.Data))
      }
    }
    getCoinHist().catch(console.error)
  }, [symbol, market])

  if (!histData) return null

  return (
    <div className="chart-container">
      <h3 className="chart-title">30-Day Price Data for {symbol}</h3>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart
          data={histData}
          margin={{ top: 10, right: 30, left: 20, bottom: 40 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis
            dataKey="time"
            tick={{ fill: "#aaa", fontSize: 11 }}
            interval={4}
          >
            <Label
              value="Date and Time"
              offset={-10}
              position="insideBottom"
              fill="#aaa"
            />
          </XAxis>
          <YAxis tick={{ fill: "#aaa", fontSize: 11 }}>
            <Label
              value="Price"
              angle={-90}
              position="insideLeft"
              fill="#aaa"
            />
          </YAxis>
          <Tooltip
            contentStyle={{ backgroundColor: "#222", border: "1px solid #555" }}
            labelStyle={{ color: "#fff" }}
            itemStyle={{ color: "#4ecca3" }}
          />
          <Line
            type="monotone"
            dataKey="open price"
            stroke="#4ecca3"
            strokeWidth={2}
            dot={{ r: 3, fill: "#4ecca3" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CoinChart
