import { FC } from "react"
import { ToastContainer } from "react-toastify"

export const WithToastify = (Component: FC) => () => (
	<>
		<Component />
		<ToastContainer
			limit={2}
			autoClose={3000}
			position="top-center"
			className="custom-toast-container"
		/>
	</>
)
