import mongoose  from "mongoose";
import bcrypt from "bcrypt";
import generaId from "./helpers/generaId.js";

    
const veterinarioSchema = mongoose.Schema({
    
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    telefono: {
        type: String,
        default: null, 
        trim: true
    },
    web: {
        type: String,
        default: null,
    },
    token: {
        type: String,
        default: generaId(),
    },
    confirmado: {
        type: Boolean,
        default: false
    },


})

veterinarioSchema.pre('save', async function() {
    if(!this.isModified('password')) {
        return;
    }
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
})

veterinarioSchema.methods.comprobarPassword = async function(passwordFormulario) {
    return await bcrypt.compare(passwordFormulario, this.password)
}


const Veterinario = mongoose.model('Veterinario', veterinarioSchema);

export default Veterinario;
