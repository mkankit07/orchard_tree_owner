import Role from '#models/role';
import User from '#models/user';

class RoleService {
  public async list(page: number, perPage: number): Promise<unknown> {
    return Role.query().orderBy('createdAt', 'desc').paginate(page, perPage);
  }

  public async create(payload: {
    name: string;
    description: string;
    accessList: Record<string, unknown>;
  }): Promise<Role> {
    return Role.create({
      name: payload.name as never,
      description: payload.description,
      accessList: payload.accessList,
      isActive: true,
    });
  }

  public async update(
    id: string,
    payload: Partial<{ name: string; description: string; accessList: Record<string, unknown>; isActive: boolean }>,
  ): Promise<Role | null> {
    return Role.updateOneBy({ id }, payload as never);
  }

  public async remove(id: string): Promise<boolean> {
    return Role.destroy(id);
  }

  public async assignToUser(userId: string, roleName: string): Promise<User> {
    const role = await Role.findOne({ name: roleName as never, isActive: true });
    if (!role) {
      throw new Error('Role not found');
    }

    const user = await User.findOrFail(userId);
    user.role = role.name;
    await user.save();
    return user;
  }
}

export default new RoleService();
