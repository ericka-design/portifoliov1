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
            Sou desenvolvedora Front-End com experiência em JavaScript,
            TypeScript, React e Next.js, criando aplicações modernas e
            performáticas. Trabalho com HTML, CSS, Tailwind CSS e Styled
            Components para construir interfaces responsivas e consistentes,
            seguindo boas práticas de Design Systems. Tenho experiência com
            Redux e RxJS para gerenciamento de estado em aplicações complexas, e
            integro REST APIs usando Node.js e Express.js quando necessário.
            Gosto de garantir qualidade no código com testes unitários e e2e
            utilizando Jest e ferramentas de automação. Domino Git, Webpack e
            metodologias ágeis (Scrum, Kanban), e já trabalhei com CI/CD,
            pipelines no Azure DevOps, garantindo entregas seguras e
            contínuas. Minha atuação combina desenvolvimento front-end moderno
            com práticas sólidas de teste, versionamento e deploy automatizado.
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
