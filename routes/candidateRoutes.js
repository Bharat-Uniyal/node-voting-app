const express = require('express');
const router = express.Router();
const candidate = require('./../models/candidate');
const { jwtAuthMiddleware, generateToken } = require('./../jwt');
const user = require('../models/user');




const checkAdminRole = async (userId) => {
    try {
        const userData = await user.findById(userId);
        if (userData.role === 'admin') {
            return true;
        }
    } catch (err) {
        return false;

    }
}


// route to add a candidate 
router.post('/', jwtAuthMiddleware, async (req, res) => {
    try {
        if (!(await checkAdminRole(req.user.id))) {
            return res.status(403).json({ message: 'User has not Admin Role' });
        }

        const data = req.body;

        const newCandidate = new candidate(data);


        const response = await newCandidate.save();
        console.log("Data Saved");

        res.status(200).json({ response: response });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
})


// route to update candidate data
router.put('/:candidateId', jwtAuthMiddleware, async (req, res) => {
    try {
        if (!(await checkAdminRole(req.user.id))) {
            return res.status(403).json({ message: 'User has not Admin Role' });
        }


        const candidateId = req.params.candidateId;
        const updatedCandidateData = req.body;


        const response = await candidate.findByIdAndUpdate(candidateId, updatedCandidateData, {
            new: true,
            runValidators: true,
        })

        if (!response) {
            return res.status(404).json({ error: 'Candidate Not Found' });
        }

        console.log('candidate data updated')
        res.status(200).json(response)
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})


// route to delete candidate data
router.delete('/:candidateId', jwtAuthMiddleware, async (req, res) => {
    try {
        if (!(await checkAdminRole(req.user.id))) {
            return res.status(403).json({ message: 'User has not Admin Role' });
        }


        const candidateId = req.params.candidateId;

        const response = await candidate.findByIdAndDelete(candidateId);

        if (!response) {
            return res.status(404).json({ error: 'Candidate Not Found' });
        }

        console.log('candidate data updated')
        res.status(200).json(response)
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})



router.post('/vote/:candidateId', jwtAuthMiddleware, async(req, res) => {
    // no admin can vote
    // one user one vote 
    const candidateId = req.params.candidateId;
    const userId = req.user.id;
    try {
        const candidateData = await candidate.findById(candidateId);
        if (!candidateData) {
            return res.status(404).json({ message: 'Candidate Not Found'});
        }
        const userData = await user.findById(userId);
        if(!userData){
            return res.status(404).json({message:'User Not Found'});
        }
        if (userData.isVoted){
            return res.status(400).json({message:'Cant Vote twice'});
        }
        if (userData.role =='admin'){
            return res.status(403).json({message: 'admin cant vote'});
        }

        candidateData.votes.push({user:userId});
        candidateData.voteCount++;
        await candidateData.save();

        //update user document
        userData.isVoted = true;
        await userData.save();

        res.status(200).json({message: 'Vote Recorded Successfully'});
    } catch (err) {
        console.log(err);
        res.status(500).json({error:"Internal Server Error"});
    }
})



//vote count

router.get('/vote/count',async(req,res)=>{
    try {
        const candidates = await candidate.find().sort({voteCount:'desc'});

        const voteRecord = candidates.map((data)=>{
            return {
                party: data.party,
                count: data.voteCount
            }
        });

        return res.status(200).json(voteRecord);

    } catch (err) {
        console.log(err);
        res.status(500).json({error: "Internal Server Error"});
    }
})


router.get('/candidates/list',async(req,res)=>{
    try {
        const candidatesList = await candidate.find({},'name party -_id');
        res.status(200).json(candidatesList);
    } catch (err) {
        console.log(err);
        res.status(500).json({error: "Internal Server Error"}); 
    }
})
module.exports = router;