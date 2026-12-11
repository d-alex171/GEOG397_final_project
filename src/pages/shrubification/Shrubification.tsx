import ShrubCard from "../../components/shrubCards/shrubCard";
import "./shrubification.css"

export default function Shrubification() {
    const lingonberry_desc = "Lingonberries produce various biological compounds to be able to withstand the cold temperatures. These compounds include high levels of vitamins and compounds with antimicrobial uses."
    const cushion_plant = "This Silene specimen demonstrates a cushion plant growth form. This growth form is low to the ground in order to withstand high winds in the Arctic. The spherical shape occurs because of a build-up of dead plant matter, which helps to insulate the plant against cold temperatures."
    const salix_arctica = "The Salix Arctica (Arctic Willow) is a prostrate woody shrub adapted to cold Arctic temperatures and high winds. When we discuss shrubification, we are talking about taller, greener shrubs – in most cases, not our friend the Arctic Willow."

    const lb_title = "By Jonas Bergsten - Photo taken by Jonas Bergsten using a Canon PowerShot G3., Public Domain, https://commons.wikimedia.org/wiki/Special:Redirect/page/1233144"
    const cp_title = "By Bjoertvedt - Own work, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/Special:Redirect/page/22551353"
    const sa_title = "By Lee Peterson - https://www.lwpetersen.com/alaska-wildflowers/arctic-willow-salix-arctica/"

    return (
      <>
        <h1>What is Shrubification?</h1>

        <div className="interviewBlock">
          <p>
          <b>“It is getting warmer every year. That’s why new plants arrive. For example, this goat willow seemed to be shorter before, but now it is tall.“ </b>
          </p>
          <p><i>Anonymous interviewee, (Ksenofontov et al., 2019)</i></p>
        </div>

        <p>
        <b>“Shrubification”</b> in this context refers to increasing shrub growth in the Arctic Tundra in response to human-caused climate change (Verdonen et al., 2026). Warmer temperatures and higher precipitation create favourable conditions for shrubs to grow in places that they previously couldn’t survive in (Verdonen et al., 2026).
        <br></br><br></br>
        <b>Wait, but isn’t a greener environment good? </b>
        <br></br><br></br>
        Yes and no...
        <br></br><br></br>
        The Arctic Tundra is a unique ecosystem. Organisms in this region have to deal with short growing seasons, high winds, and cold temperatures, in addition to polar day and polar night–the times of the year when Earth’s relationship to the sun leads to 24 hours of sun in summer, and 24 hours of night in winter–and have incredible adaptations to this climate (Körner, 2016). 
        </p>
        <div className="shrubCards">
          <ShrubCard image="./lingonberries.png" description={lingonberry_desc} title={lb_title}/>
          <ShrubCard image="./cushion_plant.png" description={cushion_plant} title={cp_title}/>
          <ShrubCard image="./salix_arctica.png" description={salix_arctica} title={sa_title}/>
        </div>
        <p>
        Warmer temperatures both threaten these species and allow for different plant forms to flourish – like shrubs. Shrubs are typically woody with varying growth forms (Myers-Smith et al., 2011). Multi-stemmed shrubs can grow up to 4 meters tall (much taller than other plants in the Tundra), while prostrate and dwarf shrubs stay closer to the ground. The height and biological characteristics of shrubs can lead to them outcompeting tundra species such as lichen, and taking over tundra ecosystems (García Criado et al., 2025). 
        <br></br><br></br>
        While increasing amounts of shrub  vegetation could lead to a higher carbon dioxide intake (removing carbon dioxide from the atmosphere), other complex ecosystem interactions mean that it is unlikely that this would be enough to slow the rate of climate change (Curasi et al., 2022; Mekonnen et al., 2021).
        <br></br><br></br>
        <b>So… what does that do?</b>
        <br></br><br></br>
        </p>
        <div className="albedo">
          <div className="leftAlbedo">
            <p>
            The tundra typically has light-coloured vegetation low to the ground and little above-ground biomass (that is, the majority of what makes up the plants  stays under the ground). This means that the tundra has a pretty high albedo, which contributes to keeping the region cool. Shrubs are a lot darker than tundra vegetation. As such, they have a lower albedo, which can contribute to making the region warmer, which leads to more shrub growth. This is what is sometimes referred to as the vegetation-albedo feedback loop.
            <br></br><br></br>
            Shrubs are a lot darker than tundra vegetation. As such, they have a lower albedo, which can contribute to making the region warmer, which leads to more shrub growth. This is what is sometimes referred to as the vegetation-albedo feedback loop (Myers-Smith et al., 2015).
            </p>
          </div>
          <div className="rightAlbedo">
            <p>
              <b>Albedo </b> refers to how much light or energy is reflected by a surface. <b>High albedo</b> means that the surface reflects a lot of energy; <b>low albedo</b> means that the surface only reflects a little bit.
            </p>
          </div>
        </div>
        <br></br><br></br>

        <div className="loop">
          <div>
          <img src="./feedback_loop.png"/>
          <br></br>
          <p>(Made by Eliza Mahon)</p>
          </div>
          <p>
            <b>Okay – so why do we care about shrubification?</b>
            <br></br><br></br>
            Warmer temperatures can threaten tundra organisms adapted to cold environments, disrupting the biological processes that are more sensitive in the cold. This means that warmer-weather plant species can outcompete the existing tundra plants, taking over their biological niches. The other organisms–birds, mammals, decomposers, insects–that depend on these plants for survival will be significantly affected (McLennan et al., 2012). 
            <br></br><br></br>
            While shrubs may be able to sequester more carbon from the atmosphere, they also release more water vapour during cellular respiration – this could also contribute to atmospheric warming, since water has a large holding capacity for water (Pearson et al., 2013).
            <br></br><br></br>
            Additionally, this could have major impacts on the Indigenous communities who depend on the land for food and cultural traditions. Language will be lost, since the words used to describe certain ecological factors won’t apply any more. Indigenous community members interviewed in Arctic Yakutia (Russia)  have noted the increasing shrub growth in their communities (Ksenofontov et al., 2019). 
          </p>
        </div>

        <div className="interviewBlock">
          <p>
          <b>“Our trees are small. They seem to grow. In some places it became lush, there are many bushes.“ </b>
          </p>
          <p><i>Anonymous interviewee (Ksenofontov et al., 2019)</i></p>
        </div>

        <p>
          Shrubification is often not considered when discussing policies around climate change in the Arctic, but it’s clearly an important piece of the puzzle. Shrub it, let’s dig deeper into this phenomenon by looking at the Shrumbers (shrub numbers).  
          <br></br><br></br>
        </p>
      </>);
  }