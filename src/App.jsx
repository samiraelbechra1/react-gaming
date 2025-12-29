import React from "react";
import NavBar from "./Components/NavBar.jsx";
import HeroSection from "./Components/HeroSection.jsx";
import Section1 from "./Components/Section1.jsx";
import Section2 from "./Components/Section2.jsx";
import AwardsSection from "./Components/AwardsSection.jsx";
import PlayReelSection from "./Components/PlayReelSection.jsx";
import MentorsSection from "./Components/MentorsSection.jsx";
import CountersSection from "./Components/CountersSection.jsx";
import NewsInsightsSection from "./Components/NewsInsightsSection.jsx";
import CTASection from "./Components/CTASection.jsx";
import Footer from "./Components/Footer.jsx";
import "./App.css";



const App = () => {
	return (
		<div>
			<NavBar />
			<HeroSection />
			<Section1 />
			<Section2 />	
			<AwardsSection />
			<PlayReelSection />
			<MentorsSection />
			<CountersSection />
			<NewsInsightsSection />
			<CTASection />
			<Footer />

		</div>	
	);
};

export default App;
