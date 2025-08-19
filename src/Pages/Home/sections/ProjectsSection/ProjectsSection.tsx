import { Box, Container, Grid, Typography, styled } from "@mui/material";
import ProjectCard, { ProjectCardProps } from "../../../../components/ProjectCard/ProjectCard";
import AnimationComponent from "../../../../components/AnimationComponent/AnimationComponent";

const ProjectsSection: React.FC = () => {

    const StyledExperience = styled("div")(({ theme }) => ({
        backgroundColor: theme.palette.primary.main,

    }));

    const projects = [
        {
            title: "Avanade - Front-end Developer",
            subtitle: "Atual",
            srcImg: "/src/assets/images/project-trello.png",
            description: "Atuo como desenvolvedora Front-End na XP, focada na entrada de clientes e fluxos de login. Trabalho com React, TypeScript e Auth0 para autenticação e autorização, garantindo integrações seguras e confiáveis. Implemento interfaces responsivas, consumo APIs e colaboro em pipelines CI/CD para entregas contínuas.",
            technologies: "Technologies: JavaScript, HTML, CSS, Typescript, React, Auth0, REST APIs, Git, Azure DevOps, CI/CD",
            websiteURL: "https://trello.com/",
            codeURL: "https://github.com/",
        }
    ]

    return (
        <StyledExperience>
            <Container maxWidth="lg">
                <Box id="projects" pt={5} pb={3}>
                    <Typography variant="h2" textAlign="center" color="primary.contrastText">Projects</Typography>
                </Box>
                <Grid container spacing={5} pb={3}>
                    {projects.map((project: ProjectCardProps, index: number) => (
                        <Grid item md={6} key={index}>
                            <AnimationComponent moveDirection={index % 2 == 0 ? "right" : "left"}>
                                <ProjectCard
                                    title={project.title}
                                    subtitle={project.subtitle}
                                    srcImg={project.srcImg}
                                    description={project.description}
                                    technologies={project.technologies}
                                    websiteURL={project.websiteURL}
                                    codeURL={project.codeURL}
                                />
                            </AnimationComponent>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </StyledExperience>
    )
}

export default ProjectsSection
