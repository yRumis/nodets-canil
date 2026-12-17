import type { Request, Response } from 'express';
import { Pet } from '../models/pets.js';
import { createMenuObject } from '../helpers/createMenuObject.js';

export const search = (req: Request, res: Response) => {
    let query: string = req.query.procura as string;
    if (!query) {
        res.redirect('/');
        return;
    }
    let list = Pet.getFromName(query);
    res.render('pages/page', {
        menu: createMenuObject(''),
        list,
        query
    })
}