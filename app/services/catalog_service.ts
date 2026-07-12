import Garden from '#models/garden';
import Tree from '#models/tree';
import Plan from '#models/plan';
import NoDataFoundException from '#exceptions/no_data_found_exception';
import UnProcessableException from '#exceptions/un_processable_exception';

class CatalogService {
  public async listGardens(
    page: number,
    perPage: number,
  ): Promise<{ data: Garden[]; meta: { total: number; perPage: number; currentPage: number; lastPage: number } }> {
    const gardens = await Garden.query()
      .select(
        Garden.columnName('name'),
        Garden.columnName('size'),
        Garden.columnName('state'),
        Garden.columnName('city'),
        Garden.columnName('country'),
        Garden.columnName('isActive'),
        Garden.columnName('isAvailable'),
        Garden.columnName('id'),
      )
      .orderBy('createdAt', 'desc')
      .paginate(page, perPage);

    const meta = {
      total: gardens.total,
      perPage: gardens.perPage,
      currentPage: gardens.currentPage,
      lastPage: gardens.lastPage,
    };
    return { data: gardens.all(), meta };
  }

  public async createGarden(payload: Partial<Garden>): Promise<void> {
    await Garden.create(payload);
  }

  public async updateGarden(id: string, payload: Partial<Garden>): Promise<void> {
    const garden = await Garden.findBy('id', id);
    if (!garden) {
      throw new NoDataFoundException('Garden not found');
    }
    await Garden.updateOneBy({ id }, payload);
  }

  public async listTrees(page: number, perPage: number): Promise<unknown> {
    return Tree.query().preload('garden').orderBy('createdAt', 'desc').paginate(page, perPage);
  }

  public async createTree(payload: Partial<Tree>): Promise<void> {
    const garden = await Garden.findBy('id', payload.gardenId);
    if (!garden) {
      throw new NoDataFoundException('Garden not found');
    }
    const existingTree = await Tree.find({ name: payload.name, gardenId: payload.gardenId });
    if (existingTree) {
      throw new UnProcessableException('Tree with the same name already exists in this garden');
    }
    await Tree.create(payload);
  }

  public async updateTree(id: string, payload: Partial<Tree>): Promise<Tree | null> {
    return Tree.updateOneBy({ id }, payload);
  }

  public async listPlans(page: number, perPage: number): Promise<unknown> {
    return Plan.query().orderBy('createdAt', 'desc').paginate(page, perPage);
  }

  public async createPlan(payload: Partial<Plan>): Promise<Plan> {
    return Plan.create(payload);
  }

  public async updatePlan(id: string, payload: Partial<Plan>): Promise<Plan | null> {
    return Plan.updateOneBy({ id }, payload);
  }
}

export default new CatalogService();
