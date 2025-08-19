import { Box, Card, Container, Grid, Typography, styled } from "@mui/material";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import SchoolIcon from "@mui/icons-material/School";
import AnimationComponent from "../../../../components/AnimationComponent/AnimationComponent";

const AboutSection: React.FC = () => {
  const StyledCard = styled(Card)(({ theme }) => ({
    padding: "10px 10px",
    textAlign: "center",
    marginBottom: "10px",
    "&:hover": {
      backgroundColor: theme.palette.secondary.light,
    },
  }));

  const skillsSet = [
    "Javascript",
    "CI/CD",
    "Typescript",
    "React",
    "Next",
    "Git",
    "HTML",
    "CSS",
    "Jest",
    "e2e",
    "Webpack",
    "Azure",
    "Figma",
    "Design Systems",
    "Agile",
    "Scrum",
    "Kanban",
    "Tailwind CSS",
    "Styled Components",
    "Node.js",
    "Express.js",
    "REST APIs",
    "Redux",
    "RxJS",
  ];

  return (
    <>
      <Container maxWidth="lg">
        <Box id="about" pt={5} mb={3}>
          <Typography variant="h2" textAlign="center">
            About me
          </Typography>
        </Box>
        <Grid
          container
          spacing={2}
          display="flex"
          justifyContent="center"
          pb={3}
        >
          <Grid item xs={9} md={2.5}>
            <AnimationComponent moveDirection="right">
              <StyledCard variant="outlined">
                <WorkspacePremiumIcon />
                <Typography textAlign="center" fontWeight={600}>
                  Experience
                </Typography>
                <Typography textAlign="center">2+ years</Typography>
                <Typography textAlign="center">Frontend Development</Typography>
              </StyledCard>
            </AnimationComponent>
          </Grid>
          <Grid item xs={9} md={2.5}>
            <AnimationComponent moveDirection="left">
              <StyledCard variant="outlined">
                <SchoolIcon />
                <Typography textAlign="center" fontWeight={600}>
                  Education
                </Typography>
                <Typography textAlign="center">
                  bachelor's in information technology
                </Typography>
                <Typography textAlign="center">UNIVESP</Typography>
              </StyledCard>
            </AnimationComponent>
          </Grid>
        </Grid>
        <Box pb={1}>
          <Typography>
            I’m a Front-End Developer with experience in JavaScript, TypeScript,
            React, and Next.js, building modern and high-performance
            applications. I work with HTML, CSS, Tailwind CSS, and Styled
            Components to create responsive, consistent user interfaces,
            following best practices in Design Systems. I have experience with
            Redux and RxJS for managing state in complex applications, and I
            integrate REST APIs using Node.js and Express.js when needed. I'm
            committed to code quality, writing unit and end-to-end tests with
            Jest and automation tools. I'm proficient in Git, Webpack, and agile
            methodologies (Scrum, Kanban), and I’ve worked with CI/CD pipelines
            in Azure DevOps to ensure safe and continuous delivery. My work
            blends modern front-end development with strong practices in
            testing, version control, and automated deployment.
          </Typography>
        </Box>
        <hr />
        <Box id="skills" pt={1} mb={3}>
          <Typography variant="h3" textAlign="center" fontWeight={300}>
            Skills
          </Typography>
        </Box>
        <Box mb={5}>
          <Grid container spacing={3} justifyContent="center">
            {skillsSet.map((skill, index) => (
              <Grid item key={index} xs={5} sm={4} md={2} lg={2}>
                <StyledCard variant="outlined">{skill}</StyledCard>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </>
  );
};

export default AboutSection;
