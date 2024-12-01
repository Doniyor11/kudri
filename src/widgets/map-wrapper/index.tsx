import { Map } from "leaflet"
import { forwardRef, ReactNode, Ref } from "react"
import { MapContainer, TileLayer } from "react-leaflet"

interface IProps {
	children: ReactNode
	center: any
	zoom: number
}
export const MapWrapper = forwardRef(
	({ center, zoom, children }: IProps, ref: Ref<Map> | undefined) => {
		return (
			<MapContainer
				ref={ref}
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
				{children}
			</MapContainer>
		)
	},
)
