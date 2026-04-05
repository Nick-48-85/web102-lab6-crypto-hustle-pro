import { useEffect, useState } from "react"
import { useParams } from "react-router"
import CoinChart from "./CoinChart"

const API_KEY = import.meta.env.VITE_APP_API_KEY

function CoinDetail() {
  const { symbol } = useParams()
  const [fullDetails, setFullDetails] = useState(null)

  useEffect(() => {
    const getCoinDetails = async () => {
      // General coin info (description, launch date, website, algorithm, etc.)
      const infoRes = await fetch(
        `https://min-api.cryptocompare.com/data/all/coinlist?fsym=${symbol}&api_key=${API_KEY}`
      )
      const infoData = await infoRes.json()

      // Market / trade data (price, volume, open, high, low)
      const priceRes = await fetch(
        `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${symbol}&tsyms=USD&api_key=${API_KEY}`
      )
      const priceData = await priceRes.json()

      setFullDetails({
        info: infoData.Data[symbol],
        numbers: priceData.RAW,
      })
    }

    getCoinDetails().catch(console.error)
  }, [symbol])

  if (!fullDetails) {
    return <div className="detail-loading">Loading {symbol} details…</div>
  }

  const info = fullDetails.info
  const nums =
    fullDetails.numbers && fullDetails.numbers[symbol]
      ? fullDetails.numbers[symbol].USD
      : null

  const imageUrl = info?.ImageUrl
    ? `https://www.cryptocompare.com${info.ImageUrl}`
    : null

  // Format a unix timestamp (seconds) into a relative string
  const timeAgo = (unixSec) => {
    if (!unixSec) return "—"
    const diff = Math.floor(Date.now() / 1000) - unixSec
    if (diff < 60) return `${diff} seconds ago`
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`
    return `${Math.floor(diff / 86400)} days ago`
  }

  const fmt = (val) =>
    val !== undefined && val !== null ? `$ ${val}` : "—"

  return (
    <div className="detail-container">
      <h1 className="detail-title">
        {info?.FullName ?? symbol} ({symbol})
      </h1>

      {imageUrl && (
        <img className="detail-image" src={imageUrl} alt={`${symbol} logo`} />
      )}

      {info?.Description && (
        <p className="detail-description">{info.Description}</p>
      )}

      {info?.Algorithm && (
        <p className="detail-algorithm">
          This coin was built with the algorithm{" "}
          <strong>{info.Algorithm}</strong>
        </p>
      )}

      <table className="detail-table">
        <tbody>
          <tr>
            <td>Launch Date</td>
            <td>{info?.AssetLaunchDate ?? "—"}</td>
          </tr>
          <tr>
            <td>Website</td>
            <td>
              {info?.AssetWebsiteUrl ? (
                <a
                  href={info.AssetWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {info.AssetWebsiteUrl}
                </a>
              ) : (
                "—"
              )}
            </td>
          </tr>
          <tr>
            <td>Whitepaper</td>
            <td>
              {info?.AssetWhitepaperUrl ? (
                <a
                  href={info.AssetWhitepaperUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Whitepaper
                </a>
              ) : (
                "—"
              )}
            </td>
          </tr>
          <tr>
            <td>Monetary Symbol</td>
            <td>{info?.Symbol ?? "—"}</td>
          </tr>
          <tr>
            <td>Market</td>
            <td>{nums?.MARKET ?? "—"}</td>
          </tr>
          <tr>
            <td>Last Transaction</td>
            <td>{nums ? timeAgo(nums.LASTUPDATE) : "—"}</td>
          </tr>
          <tr>
            <td>Last Transaction Value</td>
            <td>{nums ? `$ ${nums.LASTVOLUMETO} ${nums.LASTTRADEID ?? ""}` : "—"}</td>
          </tr>
          <tr>
            <td>Volume</td>
            <td>{nums ? fmt(nums.VOLUMEDAYTO) : "—"}</td>
          </tr>
          <tr>
            <td>Today's Open Price</td>
            <td>{nums ? fmt(nums.OPENDAY) : "—"}</td>
          </tr>
          <tr>
            <td>Highest Price during the Day</td>
            <td>{nums ? fmt(nums.HIGHDAY) : "—"}</td>
          </tr>
          <tr>
            <td>Lowest Price during the Day</td>
            <td>{nums ? fmt(nums.LOWDAY) : "—"}</td>
          </tr>
          <tr>
            <td>Change From Previous Day</td>
            <td>{nums ? fmt(nums.CHANGEDAY) : "—"}</td>
          </tr>
          <tr>
            <td>Market Cap</td>
            <td>{nums ? fmt(nums.MKTCAP) : "—"}</td>
          </tr>
        </tbody>
      </table>

      {nums && (
        <CoinChart symbol={symbol} market={nums.MARKET} />
      )}
    </div>
  )
}

export default CoinDetail
