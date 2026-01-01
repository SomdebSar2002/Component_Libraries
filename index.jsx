import React from 'react';
import ReactDOM from 'react-dom/client';
import Badge from "./components/Badges/index"
import Banner from "./components/Banners/index"
import Card from "./components/Cards/index"
import Testimonial from "./components/Testimonials/index"
import img from "./Image.png";
const colors = ["#F3F4F6", "#FEE2E2", "#FEF3C7", "#D1FAE5", "#DBEAFE", "#E0E7FF", "#EDE9FE", "#FCE7F3"]
const textcolors = ["#1F2937", "#991B1B", "#92400E", "#065F46", "#1E40AF", "#3730A3", "#5B21B6", "#9D174D"]
const types = [{ type: "success", h: "Congratulations!" },
{ type: "warning", h: "Attention" },
{ type: "error", h: "There is a problem with your application" },
{ type: "neutral", h: "Update available" }
]
const content = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam quo totam eius aperiam dolorum."

function App() {
  return (
    <>
      <div className="Badges" style={{ display: 'flex', flexDirection: 'row', gap: '8px' }}>
        {colors.map((color, i) =>
          <div className="SqPill" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Badge color={{ color, textcolor: textcolors[i] }} shape="square">Badge</Badge>
            <Badge color={{ color, textcolor: textcolors[i] }} shape="pill">Badge</Badge>
          </div>
        )}
      </div>
      {types.map(t => <Banner type={t.type}>
        <Banner.Symbol></Banner.Symbol>
        <Banner.Wrapper>
          <Banner.Header>{t.h}</Banner.Header>
          <Banner.Content>{content}</Banner.Content>
        </Banner.Wrapper>
      </Banner>)}
      <Card>
        <Card.Board>
          <Card.Logo />
          <Card.Header>
            Easy Deployment
          </Card.Header>
          <Card.Content>
            Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.
          </Card.Content>
        </Card.Board>
      </Card>

      <Testimonial>
        <Testimonial.Image src={img} />
        <Testimonial.Wrapper>
          <Testimonial.Header>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed urna nulla vitae laoreet augue. Amet feugiat est integer dolor auctor adipiscing nunc urna, sit.
          </Testimonial.Header>
          <Testimonial.Name>May Andersons</Testimonial.Name>
          <Testimonial.Designation>Workcation, CTO</Testimonial.Designation>
        </Testimonial.Wrapper>
      </Testimonial>
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
