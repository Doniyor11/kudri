import { ReactNode } from "react"
import { MapContainer, TileLayer } from "react-leaflet"

interface IProps {
	children: ReactNode
	center: any
	zoom: number
}
export const MapWrapper = ({ center, zoom, children }: IProps) => {
	return (
		<MapContainer
			center={center}
			zoom={zoom}
			style={{
				zIndex: 1,
				width: "100%",
				height: "100%",
				filter: "hue-rotate(300deg) saturate(2.5) brightness(1.1)",
			}}
		>
			<TileLayer
				url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
			/>
			{/*<TileLayer*/}
			{/*    url="https://www.google.cn/maps/vt?lyrs=m@189&gl=cn&x={x}&y={y}&z={z}&hl=en"*/}
			{/*    attribution={'Google Maps'}*/}
			{/*/>*/}
			{children}
		</MapContainer>
	)
}
