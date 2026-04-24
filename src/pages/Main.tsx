import { useLocation } from "react-router-dom"
import BrandSlider from "../layouts/BrandSlider"
import FAQAccordion from "../layouts/FAQAccordion"
import LocationSlider from "../layouts/LocationSlider"
import RentalForm from "../layouts/RentalForm"
import RentalMain from "../layouts/RentalMain"
import ReviewSlider from "../layouts/ReviewSlider"
import { useEffect } from "react"

function Main() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })

    }, [pathname])
    return (
        <div>
            <RentalForm />
            <RentalMain />
            <BrandSlider />
            <LocationSlider />
            <ReviewSlider />
            <FAQAccordion />
        </div>
    )
}

export default Main