import { Project } from "@core/models/project.model";

export const ProjectsData:Project[] = [
    {
        idProject: 'legion-cubo',
        titleProject: 'PROJECTS.LIST.legion-cubo.TITLE',
        descriptionProject: 'PROJECTS.LIST.legion-cubo.DESCRIPTION',
        technologies: ['Angular', 'NestJS', 'PostgreSQL'],
        type: 'full-stack',
        mainPhoto: './images/projects/legion_cubo/1-legion_cubo.webp',
        featuredProject: true,
    },
    {
        idProject: 'sistema-de-punto-de-venta',
        titleProject: 'PROJECTS.LIST.sistema-de-punto-de-venta.TITLE',
        descriptionProject: 'PROJECTS.LIST.sistema-de-punto-de-venta.DESCRIPTION',
        technologies: ['Angular', 'NestJS', 'PostgreSQL'],
        type: 'full-stack',
        mainPhoto: './images/projects/punto_de_venta/1-punto_de_venta.webp',
        featuredProject: true,
    },
]