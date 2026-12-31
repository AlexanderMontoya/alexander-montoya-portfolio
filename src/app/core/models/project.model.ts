export interface Project{
    idProject: string;
    titleProject: string;
    descriptionProject: string;
    technologies: string[];
    type: 'full-stack' | 'api' | 'front-end';
    mainPhoto: string;
    featuredProject: boolean;
}